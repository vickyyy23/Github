import json
import os

TASKS_FILE = "tasks.json"


def load_tasks():
    if not os.path.exists(TASKS_FILE):
        return []
    with open(TASKS_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def save_tasks(tasks):
    with open(TASKS_FILE, "w", encoding="utf-8") as file:
        json.dump(tasks, file, indent=4, ensure_ascii=False)


def add_task(tasks):
    title = input("Escribe la nueva tarea: ")
    tasks.append({
        "title": title,
        "completed": False
    })
    save_tasks(tasks)
    print("✅ Tarea agregada.")


def list_tasks(tasks):
    if not tasks:
        print("No hay tareas.")
        return

    for index, task in enumerate(tasks, start=1):
        status = "✔" if task["completed"] else "✘"
        print(f"{index}. [{status}] {task['title']}")


def complete_task(tasks):
    list_tasks(tasks)
    try:
        index = int(input("Número de tarea a completar: ")) - 1
        tasks[index]["completed"] = True
        save_tasks(tasks)
        print("🎉 Tarea completada.")
    except (IndexError, ValueError):
        print("❌ Selección inválida.")


def delete_task(tasks):
    list_tasks(tasks)
    try:
        index = int(input("Número de tarea a eliminar: ")) - 1
        tasks.pop(index)
        save_tasks(tasks)
        print("🗑️ Tarea eliminada.")
    except (IndexError, ValueError):
        print("❌ Selección inválida.")


def show_menu():
    print("\n--- GESTOR DE TAREAS ---")
    print("1. Agregar tarea")
    print("2. Listar tareas")
    print("3. Completar tarea")
    print("4. Eliminar tarea")
    print("5. Salir")


def main():
    tasks = load_tasks()

    while True:
        show_menu()
        option = input("Elige una opción: ")

        if option == "1":
            add_task(tasks)
        elif option == "2":
            list_tasks(tasks)
        elif option == "3":
            complete_task(tasks)
        elif option == "4":
            delete_task(tasks)
        elif option == "5":
            print("👋 Hasta luego")
            break
        else:
            print("❌ Opción inválida")


if __name__ == "__main__":
    main()

