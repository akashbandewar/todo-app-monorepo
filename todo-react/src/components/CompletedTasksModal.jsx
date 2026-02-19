import React from 'react'

export default function CompletedTasksModal ({completedTodos}) {
  return (
    <div className='modal fade' id='completedModal' tabIndex='-1'>
        <div className="modal-dialog modal-lg modal-dialog scrollable">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">Completed Tasks</h5>
                    <button type='button' className="btn-close" data-bs-dismiss='modal'></button>
                </div>
                <div className="modal-body">
                    <table className="table tabled-striped">
                        <thead>
                            <th>#</th>
                            <th>Task</th>
                            <th>Completed At</th>
                        </thead>
                        <tbody>
                            {completedTodos.length === 0 && (
                                <tr>
                                    <td colspan='3' className="text-center">No Completed Tasks</td>
                                </tr>
                            )}
                            {completedTodos.map((task, index) => (
                                <tr key={task.id}>
                                    <td>{index + 1}</td>
                                    <td>{TodoList.title}</td>
                                    <td>{TodoList.updatedAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
  )
}
