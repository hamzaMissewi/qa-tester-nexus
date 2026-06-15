import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

const statusColor = (status) => {
    if (status === 'passed') return 'rgb(34 197 94)';
    if (status === 'failed') return 'rgb(239 68 68)';
    if (status === 'flaky') return 'rgb(245 158 11)';
    return 'rgb(107 114 128)';
};

export default function Home() {
    const { data: tests, error: testError } = useSWR('/api/tests', fetcher);
    const { data: summary, error: summaryError } = useSWR(
        '/api/analytics/summary',
        fetcher,
    );

    return (
        <div className='page-shell'>
            <header>
                <h1>SmartQA Nexus</h1>
                <p>QA operations dashboard for automated testing teams.</p>
            </header>

            <section className='panels'>
                <article className='panel'>
                    <h2>Quality score</h2>
                    <p>{summary ? `${summary.passRate}%` : 'Loading...'}</p>
                    <small>
                        {summary
                            ? `${summary.passed} passed / ${summary.total} tests`
                            : 'Fetching analytics'}
                    </small>
                </article>
                <article className='panel'>
                    <h2>Failures</h2>
                    <p>{summary ? summary.failed : 'Loading...'}</p>
                    <small>Needs attention</small>
                </article>
                <article className='panel'>
                    <h2>Flaky tests</h2>
                    <p>{summary ? summary.flaky : 'Loading...'}</p>
                    <small>Track unstable cases</small>
                </article>
            </section>

            <section className='tests-list'>
                <h2>Recent test cases</h2>
                {testError && <p className='error'>Failed to load tests.</p>}
                <div className='grid'>
                    {tests?.map((test) => (
                        <div
                            key={test._id}
                            className='card'
                            style={{
                                borderColor: statusColor(test.lastStatus),
                            }}>
                            <h3>{test.title}</h3>
                            <p>Category: {test.category}</p>
                            <p>Priority: {test.priority}</p>
                            <small>
                                Status: <strong>{test.lastStatus}</strong>
                            </small>
                        </div>
                    ))}
                    {!tests && <p>Loading test cases…</p>}
                </div>
            </section>
        </div>
    );
}
