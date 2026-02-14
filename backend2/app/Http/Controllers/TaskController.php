<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task; 
class TaskController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $tasks = Task::where('user_id', $user->id)->get();
        return response()->json($tasks);
    }
    public function show(Request $request, $taskId)
    {
    $task=Task::find($taskId);
    if (!$task) {
        return response()->json(['message' => 'Task not found'], 404);
    }

    return response()->json($task);
    }
    public function store(Request $request){
        $request->validate([
           'content' => 'required|string|max:255',
           'priority' => 'required|string',
           'type' => 'required|string'
        ]);
        $task=Task::create([
            'content'=>$request->content,
            'priority'=>$request->priority,
            'type'=>$request->type,
            'completed'=>false,
            'user_id'=>$request->user()->id
        ]);
        return response()->json($task,201);
    }
    public function toggleDone(Request $request,$taskId){
        $task = Task::find($taskId);
        $request->validate([
            'completed'=>'required|boolean'
        ]);
        $task->update([
           'completed'=>$request->completed
        ]);
        return response()->json(['message'=>'Done'],200);

    }
    public function update(Request $request,$taskId){
        $task = Task::find($taskId);
        if(!$task){
            return response()->json(['message' => 'Task not found'], 404);
        }
        $request->validate([
            'content' => 'required|string|max:255',
           'priority' => 'required|string',
           'type' => 'required|string'
        ]);
        $task->update([
           'content'=>$request->content,
           'priority'=>$request->priority,
           'type'=>$request->type,
        ]);
        return response()->json(['message'=>'Task Updated Successfully'],200);
        


    }
    public function destroy($taskId){
        $task=Task::find($taskId);
        $task->delete();
        return response()->json(['message' => 'Task deleted successfully'],200);
    }
}
