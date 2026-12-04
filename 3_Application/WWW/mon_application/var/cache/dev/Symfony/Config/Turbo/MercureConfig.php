<?php

namespace Symfony\Config\Turbo;

use Symfony\Component\Config\Loader\ParamConfigurator;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;

/**
 * This class is automatically generated to help in creating a config.
 */
class MercureConfig 
{
    private $ignoreCookieDomainErrors;
    private $_usedProperties = [];

    /**
     * Render nothing and log a warning, instead of failing, when the authorization cookie of a private stream source cannot be created because the page is served on another domain than the hub
     * @default false
     * @param ParamConfigurator|bool $value
     * @return $this
     */
    public function ignoreCookieDomainErrors($value): static
    {
        $this->_usedProperties['ignoreCookieDomainErrors'] = true;
        $this->ignoreCookieDomainErrors = $value;

        return $this;
    }

    public function __construct(array $config = [])
    {
        if (array_key_exists('ignore_cookie_domain_errors', $config)) {
            $this->_usedProperties['ignoreCookieDomainErrors'] = true;
            $this->ignoreCookieDomainErrors = $config['ignore_cookie_domain_errors'];
            unset($config['ignore_cookie_domain_errors']);
        }

        if ($config) {
            throw new InvalidConfigurationException(sprintf('The following keys are not supported by "%s": ', __CLASS__).implode(', ', array_keys($config)));
        }
    }

    public function toArray(): array
    {
        $output = [];
        if (isset($this->_usedProperties['ignoreCookieDomainErrors'])) {
            $output['ignore_cookie_domain_errors'] = $this->ignoreCookieDomainErrors;
        }

        return $output;
    }

}
