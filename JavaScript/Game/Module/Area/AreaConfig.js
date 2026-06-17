"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    AreaAll_1 = require("../../../Core/Define/ConfigQuery/AreaAll"),
    AreaAtmosphereInfoById_1 = require("../../../Core/Define/ConfigQuery/AreaAtmosphereInfoById"),
    AreaByAreaId_1 = require("../../../Core/Define/ConfigQuery/AreaByAreaId"),
    AreaByCountryAndLevel_1 = require("../../../Core/Define/ConfigQuery/AreaByCountryAndLevel"),
    AreaByLevel_1 = require("../../../Core/Define/ConfigQuery/AreaByLevel"),
    AreaFunctionById_1 = require("../../../Core/Define/ConfigQuery/AreaFunctionById"),
    AreaReportByAreaId_1 = require("../../../Core/Define/ConfigQuery/AreaReportByAreaId"),
    AreaReportByAreaIdAndStage_1 = require("../../../Core/Define/ConfigQuery/AreaReportByAreaIdAndStage"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    ExploreProgressDefine_1 = require("../ExploreProgress/ExploreProgressDefine");
class AreaConfig extends ConfigBase_1.ConfigBase {
    constructor() {
        super(...arguments), this.nx0 = new Map
    }
    GetAreaLocalName(e) {
        let r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e);
        return r = r || ""
    }
    GetParentAreaId(e) {
        e = AreaByAreaId_1.configAreaByAreaId.GetConfig(e);
        return void 0 !== e ? e.Father : 0
    }
    GetAreaInfo(e) {
        return 0 !== e && void 0 !== (e = AreaByAreaId_1.configAreaByAreaId.GetConfig(e)) ? e : void 0
    }
    GetAllAreaInfo() {
        return AreaAll_1.configAreaAll.GetConfigList()
    }
    GetAreaAtmosphereInfo(e) {
        return AreaAtmosphereInfoById_1.configAreaAtmosphereInfoById.GetConfig(e)
    }
    GetAreaFunction(e) {
        var r, o = this.nx0.get(e);
        return o || ((o = AreaFunctionById_1.configAreaFunctionById.GetConfig(e)) ? (r = JSON.parse(o.Data),
        o = {
            Id: o.Id,
            Desc: "",
            Data: r
        }, this.nx0.set(e, o), o) : void 0)
    }
    GetAreaConfigByCountryAndLevel(e, r) {
        return AreaByCountryAndLevel_1.configAreaByCountryAndLevel.GetConfigList(e, r)
    }
    GetAreaConfigByLevel(e) {
        return AreaByLevel_1.configAreaByLevel.GetConfigList(e)
    }
    GetLevelOneAreaId(o) {
        var a = this.GetAreaInfo(o);
        if (!a || a.Level < ExploreProgressDefine_1.AREA_LEVEL) return 0;
        let n = a.Level,
            t = n === ExploreProgressDefine_1.AREA_LEVEL ? o : 0;
        if (n > ExploreProgressDefine_1.AREA_LEVEL) {
            let e = a.Father,
                r = 50;
            for (; n > ExploreProgressDefine_1.AREA_LEVEL && 0 < r;) {
                var i = this.GetAreaInfo(e);
                if (!i) break;
                if ((e = i.Father) === o) {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Area", 63, "区域配置->获取所属一级区域出现闭环，请联系策划检查配置", [
                        "parentAreaId", e
                    ], ["areaId", o], ["level", n], ["ret", t]);
                    break
                }
                n = i.Level, t = i.Level === ExploreProgressDefine_1.AREA_LEVEL ? i.AreaId : 0, --r
            }
            r <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("Area", 63, "区域配置->获取所属一级区域次数超过上限，请联系策划检查配置", [
                    "parentAreaId", e
                ], ["areaId", o], ["level", n], ["ret", t]), n > ExploreProgressDefine_1.AREA_LEVEL && Log_1.Log
                .CheckError() && Log_1.Log.Error("Area", 63, "区域配置->获取所属一级区域,查找失败>请联系策划检查配置", ["areaId", o], [
                    "level", n
                ], ["ret", t])
        }
        return t
    }
    GetStoryList(e) {
        return AreaReportByAreaId_1.configAreaReportByAreaId.GetConfigList(e)
    }
    GetStoryConfigByAreaIdAndStage(e, r) {
        return AreaReportByAreaIdAndStage_1.configAreaReportByAreaIdAndStage.GetConfig(e, r)
    }
}
exports.AreaConfig = AreaConfig;
//# sourceMappingURL=AreaConfig.js.map
