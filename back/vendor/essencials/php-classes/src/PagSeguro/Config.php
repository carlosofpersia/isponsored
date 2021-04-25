<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Essencials\PagSeguro;

class Config {

    /********* SANDBOX **********/

    const SANDBOX = true;
    
    const SANDBOX_EMAIL = "carloseduardophp@gmail.com";
    const SANDBOX_TOKEN = "33F14C8920584CB89114D64FD73F1344";
    
    const SANDBOX_URL_JS = "https://stc.sandbox.pagseguro.uol.com.br/pagseguro/api/v2/checkout/pagseguro.directpayment.js";
    const SANDBOX_URL_IMG = "https://stc.pagseguro.uol.com.br";

    const SANDBOX_SESSIONS = "https://ws.sandbox.pagseguro.uol.com.br/v2/sessions";
    const SANDBOX_CHECKOUT = "https://ws.sandbox.pagseguro.uol.com.br/v2/checkout";
    const SANDBOX_TRANSACTIONS = "https://ws.sandbox.pagseguro.uol.com.br/v2/transactions";
    const SANDBOX_URL_TRANSACTION = "https://ws.sandbox.pagseguro.uol.com.br/v3/transactions/notifications";
    
    /********* PRODUCTION **********/
    
    const PRODUCTION_EMAIL = "carloseduardophp@gmail.com";
    const PRODUCTION_TOKEN = "1990a8b0-5a2b-4bbb-8aac-62cbc498c2b24c452e844767be930c6a64a394c494289213-efba-4889-a33c-fa2b191f5f80";
    
    const PRODUCTION_URL_JS = "https://stc.pagseguro.uol.com.br/pagseguro/api/v2/checkout/pagseguro.directpayment.js";
    const PRODUCTION_URL_IMG = "https://stc.pagseguro.uol.com.br";
    const PRODUCTION_URL_IMG_SMALL = "https://stc.pagseguro.uol.com.br/public/img/payment-methods-flags/42x20/";
    
    const PRODUCTION_SESSIONS = "https://ws.pagseguro.uol.com.br/v2/sessions";
    const PRODUCTION_CHECKOUT = "https://ws.pagseguro.uol.com.br/v2/checkout";
    const PRODUCTION_TRANSACTIONS = "https://ws.pagseguro.uol.com.br/v2/transactions";
    const PRODUCTION_URL_TRANSACTION = "https://ws.pagseguro.uol.com.br/v3/transactions/notifications";
    
    const MAX_INSTALLMENT_NO_INTEREST = 2;
    const MAX_INSTALLMENT = 18;
    
    //retorno do pagseguro para salvar as informações
    const NOTIFICATION_URL = "https://luzicity.com.br/app-sponsored/wallet/pag-seguro/checkout/notification";

    public static function getAuthentication(): array {

        if (Config::SANDBOX === true) {
            return [
                "email" => Config::SANDBOX_EMAIL,
                "token" => Config::SANDBOX_TOKEN
            ];
        } else {
            return [
                "email" => Config::PRODUCTION_EMAIL,
                "token" => Config::PRODUCTION_TOKEN
            ];
        }
    }

    public static function getUrlSessions(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_SESSIONS : Config::PRODUCTION_SESSIONS;
    }

    public static function getTransactions(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_TRANSACTIONS : Config::PRODUCTION_TRANSACTIONS;
    }

    public static function getCheckout(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_CHECKOUT : Config::PRODUCTION_CHECKOUT;
    }

    public static function getMaxInstallmentNoInterest() {
        return Config::MAX_INSTALLMENT_NO_INTEREST;
    }

    public static function getMaxInstallment() {
        return Config::MAX_INSTALLMENT;
    }

    public static function getUrlJs(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_URL_JS : Config::PRODUCTION_URL_JS;
    }

    public static function getUrlImg(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_URL_IMG : Config::PRODUCTION_URL_IMG;
    }

    public static function getUrlImgSmall(): string {
        return Config::PRODUCTION_URL_IMG_SMALL;
    }

        
    public static function getUrlTransaction(): string {
        return (Config::SANDBOX === true) ? Config::SANDBOX_URL_TRANSACTION : Config::PRODUCTION_URL_TRANSACTION;
    }
    
    public static function getEnvironment(): string {
        return (Config::SANDBOX === true) ? 'SANDBOX' : 'PRODUCTION';
    }

}
