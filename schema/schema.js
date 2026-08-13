
const graphql = require('graphql')
const { GraphQLObjectType, GraphQLString, GraphQLSchema } = graphql;
const _ = require ('lodash')
// lodash is used to perform CRUD operations on an array 




const books = [
    {id: '1', name: 'Name of the Wind', genre: 'Fantasy' },
    {id: '2', name: 'The Silent Patience', genre: 'Fantasy'},
    {id: '3', name: 'Name of the Wind', genre: 'Fantasy' },
    {id: '4', name: 'Name of the Wind', genre: 'Fantasy'},
    {id: '5', name: 'Name of the Wind', genre: 'Fantasy'},
    {id: '6', name: 'Name of the Wind', genre: 'Fantasy'},
    {id: '7', name: 'Name of the Wind', genre: 'Fantasy'},
]


const BookType = new GraphQLObjectType({
    name: 'Book', 
    // name is an identifier 
    fields: () => ({
        id: {type: GraphQLID},
        name: {type: GraphQLString},
        genre: {type: GraphQLString},
        author: {
            type: AuthorType,
        resolve(parent,args) {
            // console.log(parent);
            return _.find(authors, {id: parent.authorId})
            }
        }
        
    })
})


const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: {
        book: {
            type: BookType,
            args: {id:{type: GraphQLString}},
            resolve(parent, args) {
                // console.log(args);
                return _.find(books, {id: args.id})
                
            }
        }, 

        author: {
            type: AuthorType,
            args: {id: { type: GraphQLString } },
            resolve(parent, args) {
                // console.log(args);
                return _.find(authors, {id: args.id})
                
            }
        }, 


        books: {
            type: new GraphQLList (BookType),
            resolve(parent, args) {
                // console.log(args);
                return books
            }
        }
    }
})


const authors = [
    { id: 1, name: 'Ayodeji Muraina', age: 10, nationality: 'Nigeria' },
    { id: 2, name: 'Chimamanda Adichie', age: 45, nationality: 'Nigeria' },
    { id: 3, name: 'J.K. Rowling', age: 57, nationality: 'United Kingdom' },
    { id: 4, name: 'George R.R. Martin', age: 74, nationality: 'United States' },
    { id: 5, name: 'Brandon Sanderson', age: 48, nationality: 'United States' },
    { id: 6, name: 'Terry Pratchett', age: 66, nationality: 'United Kingdom' }
]

// const RootQuery = new GraphQLObjectType({
//     name: 'RootQueryType',
//     fields: {
//         book: {
//             type: BookType,
//             args: {id:{type: GraphQLString}},
//             resolve(parent, args) {
//                 //

//             }
//         }
//     }
// })



const Mutation = new GraphQLObjectType({
    name: 'Mutation', 
    fields: {
        addAuthor: {
            type: AuthorType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) }, 
                nationality: { type: new GraphQLNonNull(GraphQLString) }
            },
            async resolve(parent, args) {
                try {
                    let author = new authorModel({
                        name: args.name,
                        age: args.age,
                        nationality: args.nationality
                    });
                    console.log('author saved');
                    return await author.save();
                } catch (err) {
                    console.log(err);
                }
            }
        },
        addBook: {
            type: BookType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                genre: { type: new GraphQLNonNull(GraphQLString) },
                authorId: { type: new GraphQLNonNull(GraphQLID) }
            },
            async resolve(parent, args) {
                try {
                    let book = new bookModel({
                        name: args.name,
                        genre: args.genre,
                        authorId: args.authorId
                    })
                    return await book.save();
                } catch (err) {
                    console.log(err);
                }
            }
        }
    }
})



module.exports = new GraphQLSchema({
    query: RootQuery
})

