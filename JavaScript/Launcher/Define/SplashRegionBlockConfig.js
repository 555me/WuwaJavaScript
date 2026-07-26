"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplashRegionBlockConfig = void 0;
const SECS_PER_DAY = 86400;
CACHE_TTL_DAYS = 30;
class SplashRegionBlockConfig
{}(exports.SplashRegionBlockConfig = SplashRegionBlockConfig).Enabled = !0;
SplashRegionBlockConfig.BlockedRegions = ["TW", "KR"];
SplashRegionBlockConfig.CacheTtlSecs = CACHE_TTL_DAYS * SECS_PER_DAY;
SplashRegionBlockConfig.RequestTimeoutSecs = 3;
SplashRegionBlockConfig.FallbackBlockOnFailure = !1;
SplashRegionBlockConfig.TestMode = !1;
SplashRegionBlockConfig.TestForcedRegion = "";
SplashRegionBlockConfig.GeoIpProviders = [
{
    Name: "country.is",
    Url: "https://api.country.is/",
    CountryRegex: /"country"\s*:\s*"(?<code>[A-Za-z]{2})"/
},
{
    Name: "ipinfo.io",
    Url: "https://ipinfo.io/json",
    CountryRegex: /"country"\s*:\s*"(?<code>[A-Za-z]{2})"/
},
{
    Name: "ipapi.is",
    Url: "https://api.ipapi.is/",
    CountryRegex: /"country_code"\s*:\s*"(?<code>[A-Za-z]{2})"/
}];
//# sourceMappingURL=SplashRegionBlockConfig.js.map
