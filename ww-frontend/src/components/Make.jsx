function Make() {
    
    return (
        <div>

            <form className="shelf-form">

                <label for="shelf">Upload a Story:</label>
                <input type="file" id="shelf" name="shelf"></input>
                <br></br><br></br>
                <input type="submit" value="Submit" className="submit"></input>

            </form>
            
            <h2 className="or">-or-</h2>

            <form className="write-form">

                <label for="write">Write one now!</label><br></br>
                <textarea id="write" name="write" rows="10" cols="50"></textarea>

                <br></br><br></br>
                <input type="submit" value="Submit" className="submit"></input>
            </form>

        </div>
    )
}

export default Make;