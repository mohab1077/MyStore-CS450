import { supportContactsModel } from "../modules/contacts"

export const contactShow = async () => {
    const find = await supportContactsModel.findOne({});
    return ({ status: 200, msg: find });
}

interface Icontact {
    number: string[];
    email: string[];
}
export const editContacts = async ({ number, email }: Icontact) => {
    const contact = await supportContactsModel.findOneAndUpdate(
        {},
        {
            email,
            number
        },
        {
            new: true,
            upsert: true
        }
    );
    return ({ status: 200, msg: "Contacts updated successfully" });
}