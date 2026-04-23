// Part A - System: Simple Notes Management System
// 1. Base Class – User
// class User {
//   private _id: number;
//   public name: string;
//   public email: string;
//   private _password: string;
//   public phone: string;
//   private _age: number;

//   constructor(
//     id: number,
//     name: string,
//     email: string,
//     password: string,
//     phone: string,
//     age: number
//   ) {
//     this._id = id;
//     this.name = name;
//     this.email = email;
//     this._password = password;
//     this.phone = phone;
    
//     // We call the setter here to ensure the initial age is also validated
//     this.age = age; 
//   }

//   // Getter and Setter for age validation (18 - 60)
//   get age(): number {
//     return this._age;
//   }

//   set age(value: number) {
//     if (value >= 18 && value <= 60) {
//       this._age = value;
//     } else {
//       throw new Error("Age must be between 18 and 60.");
//     }
//   }

//   // Method to print user information
//   public displayInfo(): void {
//     console.log(`
//       User ID: ${this._id}
//       Name:    ${this.name}
//       Email:   ${this.email}
//       Phone:   ${this.phone}
//       Age:     ${this._age}
//     `);
//   }
// }

// // Quick Test:
// const user1 = new User(1, "Jane Doe", "jane@example.com", "secret123", "555-0199", 25);
// user1.displayInfo();

//--------------------------------------------------------------------------------------------------------------------

// 2. Inheritance – Admin User 
// class Admin extends User {
//   constructor(
//     id: number,
//     name: string,
//     email: string,
//     password: string,
//     phone: string,
//     age: number
//   ) {
//     // The super() method calls the constructor of the parent class (User)
//     super(id, name, email, password, phone, age);
//   }

//   // Method specific to the Admin class
//   public manageNotes(): void {
//     console.log(`Admin ${this.name} is now managing the system notes...`);
//     // Future logic for editing/deleting any user's notes would go here
//   }
// }

//---------------------------------------------------------------------------------------------------------

// 3. Class note
// class Note {
//   public id: number;
//   public title: string; 
//   public content: string;
//   public userId: number; // Reference to the User's ID

//   constructor(id: number, title: string, content: string, userId: number) {
//     this.id = id;
//     this.title = title;
//     this.content = content;
//     this.userId = userId;
//   }

//   // Returns a short preview of the note content
//   public preview(): string {
//     const previewLength = 50;
    
//     if (this.content.length > previewLength) {
//       return this.content.substring(0, previewLength) + "...";
//     }
    
//     return this.content;
//   }
// }
// 1. Create an Admin User
// const adminUser = new Admin(99, "Alice Admin", "alice@system.com", "adminPass", "555-0000", 35);
// adminUser.displayInfo(); // Inherited from User
// adminUser.manageNotes(); // Specific to Admin

// // 2. Create a Note linked to the Admin (or any user)
// const myNote = new Note(
//   101, 
//   "Meeting Notes", 
//   "Today we discussed the new TypeScript project requirements, including inheritance and encapsulation. We also reviewed the class diagrams.", 
//   adminUser.id // Using the admin's ID as the reference
// );

// // 3. Test the preview method
// console.log(`Note Title: ${myNote.title}`);
// console.log(`Preview: ${myNote.preview()}`);
// Output: "Preview: Today we discussed the new TypeScript project requ..."

//------------------------------------------------------------------------------------------------------------------

// 4. Composition-NoteBook and notes
// class NoteBook {
//   // A collection of Note objects
//   private notes: Note[] = []; 

//   /**
//    * By instantiating the Note inside this method, we enforce Composition.
//    * The NoteBook strictly owns and manages the lifecycle of its Notes.
//    */
//   public addNote(id: number, title: string, content: string, userId: number): void {
//     const newNote = new Note(id, title, content, userId);
//     this.notes.push(newNote);
//     console.log(`Note '${title}' added to the notebook.`);
//   }

//   /**
//    * Removes a note based on its ID.
//    */
//   public removeNote(noteId: number): void {
//     const initialLength = this.notes.length;
//     // Filter out the note with the matching ID
//     this.notes = this.notes.filter(note => note.id !== noteId);
    
//     if (this.notes.length < initialLength) {
//       console.log(`Note with ID ${noteId} successfully removed.`);
//     } else {
//       console.log(`Note with ID ${noteId} was not found.`);
//     }
//   }

//   // A helpful extra method to view the contents of the notebook
//   public displayNotes(): void {
//     console.log(`\n--- Notebook currently holds ${this.notes.length} note(s) ---`);
//     this.notes.forEach(note => {
//       console.log(`[ID: ${note.id}] ${note.title} - ${note.preview()}`);
//     });
//     console.log(`----------------------------------------------\n`);
//   }
// }
// 1. Create a new NoteBook
// const myNoteBook = new NoteBook();

// // 2. Add notes to the NoteBook 
// // (Notice we pass the data, and the NoteBook creates the actual Note objects internally)
// myNoteBook.addNote(1, "TypeScript Basics", "TypeScript adds static typing to JavaScript.", 99);
// myNoteBook.addNote(2, "OOP Principles", "We are learning about Inheritance, Encapsulation, and Composition today.", 99);

// // 3. Display the notes
// myNoteBook.displayNotes();

// // 4. Remove a note
// myNoteBook.removeNote(1);

// // 5. Display again to verify removal
// myNoteBook.displayNotes();

//-------------------------------------------------------------------------------------------------------------------

// 5. Aggregation – User and Notebook
// class User {
//   private _id: number;
//   public name: string;
//   public email: string;
//   private _password: string;
//   public phone: string;
//   private _age: number;

//   // AGGREGATION: A user can own multiple notebooks.
//   // The Notebooks exist independently and are added to this array.
//   public notebooks: NoteBook[] = []; 

//   constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
//     this._id = id;
//     this.name = name;
//     this.email = email;
//     this._password = password;
//     this.phone = phone;
//     this.age = age; 
//   }

//   // Getter and Setter for age omitted for brevity (same as Part 1)
//   get age(): number { return this._age; }
//   set age(value: number) { 
//       if (value >= 18 && value <= 60) { this._age = value; } 
//       else { throw new Error("Age must be between 18 and 60."); }
//   }

//   // Method to satisfy the Aggregation requirement
//   public addNotebook(notebook: NoteBook): void {
//     this.notebooks.push(notebook);
//     console.log(`Notebook assigned to user: ${this.name}`);
//   }

//   public displayInfo(): void {
//     console.log(`User: ${this.name} | Owns ${this.notebooks.length} Notebook(s)`);
//   }
// }

//-------------------------------------------------------------------------------------------------------------------------

// 6. Association - Note and User
// Updated Note Class (Association)
// class Note {
//   public id: number;
//   public title: string; 
//   public content: string;
  
//   // ASSOCIATION: The note "knows about" its author.
//   public author: User; 

//   constructor(id: number, title: string, content: string, author: User) {
//     this.id = id;
//     this.title = title;
//     this.content = content;
//     this.author = author;
//   }

//   public preview(): string {
//     const previewLength = 50;
//     if (this.content.length > previewLength) {
//       return this.content.substring(0, previewLength) + "...";
//     }
//     return this.content;
//   }
// }

// // Updated NoteBook Class (Composition)
// class NoteBook {
//   private notes: Note[] = []; 

//   // We now pass the 'author' (User object) into the addNote method
//   // to satisfy the Note's Association requirement, while still keeping 
//   // the Composition relationship (NoteBook creating the Note).
//   public addNote(id: number, title: string, content: string, author: User): void {
//     const newNote = new Note(id, title, content, author);
//     this.notes.push(newNote);
//     console.log(`Note '${title}' added by author ${author.name}.`);
//   }
// }
// 1. Create a User
// const user1 = new User(1, "John Doe", "john@example.com", "pass123", "555-1234", 28);

// // 2. Create Notebooks independently (Preparation for Aggregation)
// const workNotebook = new NoteBook();
// const personalNotebook = new NoteBook();

// // 3. AGGREGATION: Link the independent notebooks to the user
// user1.addNotebook(workNotebook);
// user1.addNotebook(personalNotebook);

// // 4. COMPOSITION & ASSOCIATION: The notebook creates the note (Composition), 
// // and the note is linked to the user who wrote it (Association).
// workNotebook.addNote(
//   101, 
//   "Project Deadline", 
//   "The TypeScript OOP assignment is due this week.", 
//   user1 // Passing the User object to establish Association
// );

// // Display the result
// user1.displayInfo();
// Output: "User: John Doe | Owns 2 Notebook(s)"

//-----------------------------------------------------------------------------------------------------------------------

// 7. Generics- Data Storage

// class Storage<T> {
//   // An array that holds items of type 'T'
//   private items: T[] = [];

//   /**
//    * Adds an item to the storage array.
//    */
//   public addItem(item: T): void {
//     this.items.push(item);
//     console.log("Item successfully added.");
//   }

//   /**
//    * Finds and removes a specific item from the storage array.
//    */
//   public removeItem(item: T): void {
//     const index = this.items.indexOf(item);
    
//     if (index !== -1) {
//       this.items.splice(index, 1);
//       console.log("Item successfully removed.");
//     } else {
//       console.log("Item not found in storage.");
//     }
//   }

//   /**
//    * Returns all stored items. 
//    * Returning a spread copy [...this.items] is a good OOP practice 
//    * to prevent external modification of the private array.
//    */
//   public getAllItems(): T[] {
//     return [...this.items]; 
//   }
// }
// --- 1. Storing Strings ---
// const stringStorage = new Storage<string>();

// stringStorage.addItem("TypeScript");
// stringStorage.addItem("JavaScript");
// stringStorage.removeItem("JavaScript");

// console.log("String Storage:", stringStorage.getAllItems()); 
// // Output: String Storage: [ 'TypeScript' ]


// // --- 2. Storing Numbers ---
// const numberStorage = new Storage<number>();

// numberStorage.addItem(100);
// numberStorage.addItem(200);

// console.log("Number Storage:", numberStorage.getAllItems()); 
// // Output: Number Storage: [ 100, 200 ]


// // --- 3. Storing Custom Objects (from previous parts) ---
// const userStorage = new Storage<User>();

// // Assuming user1 and adminUser were created earlier
// userStorage.addItem(user1);
// userStorage.addItem(adminUser);

// console.log("User Storage contains", userStorage.getAllItems().length, "users.");

//------------------------------------------------------------------------------------------------------------------

// partB - UML Digram
// 1- Draw the Class Diagram

// in the folder image




// 2- Identify Relationships
// Inheritance

// UML Symbol: A solid line with a hollow (unfilled) triangle/arrowhead pointing toward the parent class.

// In the Diagram: This connects the Admin class to the User class. The hollow arrow points at User, indicating that Admin inherits from it.

// Composition

// UML Symbol: A solid line with a filled (solid black) diamond attached to the "whole" or "owner" class.

// In the Diagram: This connects NoteBook to Note. The filled diamond is attached to the NoteBook, meaning the notebook strictly owns the notes, and if the notebook is destroyed, the notes are destroyed with it.

// Aggregation

// UML Symbol: A solid line with a hollow (unfilled) diamond attached to the "container" class.

// In the Diagram: This connects User to NoteBook. The hollow diamond is attached to the User, indicating a "has-a" relationship where the user owns notebooks, but the notebooks can technically exist independently of the user.

// Association

// UML Symbol: A simple solid line (sometimes ending with a simple open arrowhead to show navigability).


