
import { EmailAddress } from "@clerk/nextjs/dist/types/server";
import { Inngest } from "inngest";
import connectDb from "./db";
import { User } from "@nextui-org/react"; // if not work add import from model/user


// Create a client to send and receive events
export const inngest = new Inngest({ id: "my-app" });

//inngest function to  save user data to a database

export const syncUserCreation = inngest.createFunction(
    {
        id:'sync-user-from-clerk'
    },
    {event:'clerk/user.created'},
    async ({event})=>{
        const {id,first_name, last_name, eamil_addresses, image_url}=event.data
        const userData = {
            _id:id,
            email: EmailAddress[0].email_address,
            name:first_name+' '+last_name,
            imageUrl:image_url
        }

        await connectDb()
        await User.create(userData)
    }
)

// to update user data in database

export const syncUserUpdation = inngest.createFunction(
    {
        id:'update-user-from-clerk'
    },

    {
        event: 'clerk/user.upadated'
    },

    async ({event})=>{
        const {id,first_name, last_name, eamil_addresses, image_url}=event.data
        const userData = {
            _id:id,
            email: EmailAddress[0].email_address,
            name:first_name+' '+last_name,
            imageUrl:image_url
        }

        await connectDb()
        await User.findByIdAndUpadate(id,userData)
    }
)

// inngest funtion to delete user from database

export const syncUserDeletion = inngest.createFunction(
    {
        id: 'delete-user-with-clerk'
    },

      {
        event: 'clerk/user.delete'
      },
      async ({event})=>{
        const {id}= event.data
        await connectDb()
        await User.findByIdAndDelete(id)
      }
)