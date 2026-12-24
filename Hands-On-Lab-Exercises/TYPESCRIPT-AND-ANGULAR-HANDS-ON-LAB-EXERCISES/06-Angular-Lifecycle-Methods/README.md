# 06 - Angular Lifecycle Methods

Simple standalone Angular 18 application demonstrating all 8 Angular component lifecycle hooks using the Student Management model (`studentId`, `studentName`, `department`, `email`, `marks`).

## Exercises Covered

1. **Exercise 1 – All 8 Lifecycle Methods:** Implemented `ngOnChanges()`, `ngOnInit()`, `ngDoCheck()`, `ngAfterContentInit()`, `ngAfterContentChecked()`, `ngAfterViewInit()`, `ngAfterViewChecked()`, and `ngOnDestroy()` in `StudentLifecycleComponent`.
2. **Exercise 2 – `ngOnInit()`:** `AppComponent` loads the initial student records inside `ngOnInit()`, and `StudentLifecycleComponent` starts an active timer inside `ngOnInit()`.
3. **Exercise 3 – `ngOnChanges()`:** `StudentLifecycleComponent` inspects `SimpleChanges` to track the previous and current student name and count total `@Input()` changes.
4. **Exercise 4 – `ngOnDestroy()`:** Clears the running `setInterval` timer when the child component is removed from the DOM using the **Destroy Child Component** button.
5. **Exercise 5 – `console.log()` Observation:** Every lifecycle hook logs its name and order to the browser DevTools Console.

## Execution Order

1. `constructor()`
2. `ngOnChanges()` *(on initial input binding and every `@Input()` change)*
3. `ngOnInit()` *(once)*
4. `ngDoCheck()`
5. `ngAfterContentInit()` *(once, with projected `<ng-content>`)*
6. `ngAfterContentChecked()`
7. `ngAfterViewInit()` *(once)*
8. `ngAfterViewChecked()`
9. `ngOnDestroy()` *(once, when removed from DOM)*

## Folder Structure

```text
06-Angular-Lifecycle-Methods/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── student-lifecycle/
│   │   │   └── student-lifecycle.component.ts
│   │   └── app.component.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
└── README.md
```

## How to Run

```bash
npm install
NG_CLI_ANALYTICS=false npm start
```

Open `http://localhost:4200` and press `F12` → **Console** to observe the lifecycle logs:
- On page load, you will see hooks `0` through `7`.
- Click another student button to trigger `ngOnChanges()`.
- Click **Destroy Child Component** to trigger `ngOnDestroy()` and stop the timer.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```
