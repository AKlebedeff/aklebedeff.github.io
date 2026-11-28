CREATE TABLE departments (id NUMBER PRIMARY KEY, name VARCHAR2(100));
CREATE TABLE employees (id NUMBER PRIMARY KEY, name VARCHAR2(100), department_id NUMBER REFERENCES departments(id), salary NUMBER);
INSERT INTO departments VALUES (1, 'IT');
INSERT INTO employees VALUES (1, 'Alex', 1, 60000);
COMMIT;
