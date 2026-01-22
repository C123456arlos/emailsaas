import { db } from "./server/db";

await db.user.create({
    data: {
        emailAddress: 'test@test.com',
        firstName: 'name1',
        lastName: 'person1',
    }
})
console.log('done')