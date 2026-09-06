"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoWeatherData = void 0;
class PhotoWeatherData
{
    constructor(t, e)
    {
        this.WeatherId = 0;
        this.WeatherId = t ?? 0;
        this.Lo = e
    }
    get IsDefault()
    {
        return void 0 === this.Lo
    }
    get PhotoWeatherType()
    {
        return this.Lo?.Id ?? 0
    }
    get Icon()
    {
        return this.Lo?.Icon ?? ""
    }
    get Name()
    {
        return this.Lo?.Name ?? ""
    }
}
exports.PhotoWeatherData = PhotoWeatherData;
//# sourceMappingURL=PhotoWeatherData.js.map
