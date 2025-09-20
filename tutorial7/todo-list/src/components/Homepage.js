import React, { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase.js";
import { useNavigate } from "react-router-dom";
import { uid } from "uid";
import { set, ref, onValue, remove, update } from "firebase/database";
import "./homepage.css";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LogoutIcon from '@mui/icons-material/LogoutOutlined';
import CheckIcon from '@mui/icons-material/Check';

export default function Homepage() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]); //variable where we store all the todos
    const [isEdit, setIsEdit] = useState(false);//only turn true when we click update button
    const [tempUidd, setTempUidd] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        auth.onAuthStateChanged((user) => {
            if (user) {
                // read
                onValue(ref(db, `/${auth.currentUser.uid}`), (snapshot) => { //if users sign in ref the database ,id of current users id
                    setTodos([]); //every time it reads the database, the array resets that way it doesnt re add the old value
                    const data = snapshot.val();
                    if (data !== null) {
                        Object.values(data).map((todo) => {
                            setTodos((oldArray) => [...oldArray, todo]);
                        }); //take old array and add the new todo
                    }
                });
            } else if (!user) { // if the user is not signed in , navigate to the welcome page
                navigate("/");
            }
        });
    }, []);
 //will handle signout and navigate user to the welcome page
    const handleSignOut = () => {
        signOut(auth)
            .then(() => {
                navigate("/");
            })
            .catch((err) => {
                alert(err.message);
            });
    };

    // add
    const writeToDatabase = () => {
        const uidd = uid(); //1gthdhhbj
        set(ref(db, `/${auth.currentUser.uid}/${uidd}`), { //authentication page, each user has uid
            todo: todo, //for each user theres a folder 
            uidd: uidd
        });

        setTodo("");
    };

    // update
    const handleUpdate = (todo) => {
        setIsEdit(true);
        setTodo(todo.todo); 
        setTempUidd(todo.uidd);
    };

    const handleEditConfirm = () => {
        update(ref(db, `/${auth.currentUser.uid}/${tempUidd}`), {
            todo: todo,
            tempUidd: tempUidd
        });

        setTodo("");
        setIsEdit(false);
    };

    // delete
    const handleDelete = (uid) => {
        remove(ref(db, `/${auth.currentUser.uid}/${uid}`));
    };

    return (
        <div className="homepage">
            <input
                className="add-edit-input"
                type="text"
                placeholder="Add todo..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />

            {todos.map((todo) => (
                <div className="todo">
                    <h1>{todo.todo}</h1>
                    <EditIcon
                        fontSize="large"
                        onClick={() => handleUpdate(todo)}
                        className="edit-button"
                    />
                    <DeleteIcon
                        fontSize="large"
                        onClick={() => handleDelete(todo.uidd)}
                        className="delete-button"
                    />
                </div>
            ))}

            {isEdit ? (//if true handle first div, if false handle second div
                <div> 
                    <CheckIcon onClick={handleEditConfirm} className="add-confirm-icon" /> 
                </div>
            ) : (
                <div>
                    <AddIcon onClick={writeToDatabase} className="add-confirm-icon" />
                </div>
            )}
            <LogoutIcon onClick={handleSignOut} className="logout-icon" />
        </div>
    );
}