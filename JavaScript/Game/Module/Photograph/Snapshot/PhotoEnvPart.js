"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoEnvPart = void 0;
const PhotoAtmosphereById_1 = require("../../../../Core/Define/ConfigQuery/PhotoAtmosphereById");
PhotoWindDirectionById_1 = require("../../../../Core/Define/ConfigQuery/PhotoWindDirectionById");
ModelManager_1 = require("../../../Manager/ModelManager");
WeatherController_1 = require("../../Weather/WeatherController");
PhotographController_1 = require("../PhotographController");
class PhotoEnvPart
{
    constructor()
    {
        this.WeatherId = 0;
        this.AtmosphereId = 0;
        this.WindId = 0
    }
    SaveDataToProto(t)
    {
        t.fOy = this.WeatherId;
        t.nsf = this.AtmosphereId;
        t.COy = this.WindId
    }
    LoadDataFromProto(t)
    {
        this.WeatherId = t.fOy;
        this.AtmosphereId = t.nsf;
        this.WindId = t.COy
    }
    CopyFrom(t)
    {
        this.WeatherId = t.WeatherId;
        this.AtmosphereId = t.AtmosphereId;
        this.WindId = t.WindId
    }
    Capture()
    {
        this.WeatherId = WeatherController_1.WeatherController.IsWeatherPreviewing ? ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId : 0;
        var t = this.wJS();
        t && (this.WindId = t.GetCurrentWindId(); this.AtmosphereId = t.GetCurrentAtmosphereId())
    }
    Apply()
    {
        this.qtM();
        this.rwS();
        this.FtM()
    }
    qtM()
    {
        this.WeatherId <= 0 || (WeatherController_1.WeatherController.IsWeatherPreviewing || WeatherController_1.WeatherController.EnterWeatherPreview(), WeatherController_1.WeatherController.ChangeCurrentWeather(this.WeatherId, .2))
    }
    rwS()
    {
        var t;
        e = this.wJS();
        !e || this.WindId <= 0 || (t = PhotoWindDirectionById_1.configPhotoWindDirectionById.GetConfig(this.WindId)) && e.SelectWind(this.WindId, t.Direction, t.DefaultStrength, t.IsDefault)
    }
    FtM()
    {
        var t;
        e = this.wJS();
        !e || this.AtmosphereId <= 0 || (t = PhotoAtmosphereById_1.configPhotoAtmosphereById.GetConfig(this.AtmosphereId)) && e.SelectAtmosphere(this.AtmosphereId, t.EffectType, t.DefaultStrength, t.IsDefault)
    }
    wJS()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
}
exports.PhotoEnvPart = PhotoEnvPart;
//# sourceMappingURL=PhotoEnvPart.js.map
