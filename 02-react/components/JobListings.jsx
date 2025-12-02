
import { JobCard } from './JobCard'

export function JobListings ( {jobs} ) {
    return (
        <>
            {
                jobs.length === 0 && (
                    <p style={{ textAlign: 'center', padding: '1rem', textWrap: 'balance'}}>
                        No se han encontrado empelos que coincidan con la búsqueda
                    </p>
                )
            }
            <div className="jobs-listings">
                {jobs.map(job => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
        </>
    )
}