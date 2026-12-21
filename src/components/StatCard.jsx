function StatCard({title, value , subtitle , icon , color}) {

    return (

        <div className="stat-card">
            <div className="stat-top">
                <div>
                    <p>{title}</p>
                    <h2>{value}</h2>
                </div>

                <div className="stat-icon"
                style={{backgroundColor:color}}>

                </div>
                <p className="stat-subtitle">{subtitle}</p>
            </div>

        </div>
    )
}

export default StatCard