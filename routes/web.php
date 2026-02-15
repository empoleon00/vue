<?php

use Illuminate\Support\Facades\Route;

Route::get('/{any}', function () {
    return view('welcome'); // o tu Blade principal que monta Vue
})->where('any', '.*');
