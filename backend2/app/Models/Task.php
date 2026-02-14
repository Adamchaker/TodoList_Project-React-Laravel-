<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;
class Task extends Model
{
    use HasFactory;
    protected $fillable = ['content', 'priority', 'type','completed','user_id'];
    protected $casts = [
    'completed' => 'boolean'
    ];
    public function user(){
        return $this->belongsTo(User::class);
    }
}
