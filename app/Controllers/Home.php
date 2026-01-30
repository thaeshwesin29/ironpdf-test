<?php
namespace App\Controllers;

class Home extends BaseController {
    public function index() {
        $jsonData = file_get_contents(ROOTPATH . 'data/content.json');
        $data['content'] = json_decode($jsonData, true);
        
        return view('layout/header')
             . view('home', $data)
             . view('layout/footer');
    }
}