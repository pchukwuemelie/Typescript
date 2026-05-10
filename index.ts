interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

type Person = User | Admin;

type Criteria<T extends Person['type']> =
    Partial<Omit<Extract<Person, { type: T }>, 'type'>>;

function filterPersons<T extends Person['type']>(
    persons: Person[],
    personType: T,
    criteria: Criteria<T>
): Extract<Person, { type: T }>[] {
    return persons
        .filter((person): person is Extract<Person, { type: T }> => person.type === personType)
        .filter(person => {
            const criteriaKeys = Object.keys(criteria) as (keyof Criteria<T>)[];

            return criteriaKeys.every(fieldName => {
                return person[fieldName] === criteria[fieldName];
            });
        });
}