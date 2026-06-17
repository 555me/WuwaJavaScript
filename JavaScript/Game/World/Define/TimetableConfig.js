"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TimeScheduleConfig = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
TimeScheduleById_1 = require("../../../Core/Define/ConfigQuery/TimeScheduleById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
PublicUtil_1 = require("../../Common/PublicUtil");
class TimeScheduleConfig extends ConfigBase_1.ConfigBase
{

    constructor()
    {

        super(...arguments);
        this.sPd = void 0
    }
    OnInit()
    {

        return this.sPd = new Map, !0
    }
    OnClear()
    {

        return !(this.sPd = void 0)
    }
    GetTimeScheduleData(e)
    {

        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {

            if (!this.sPd.get(e))
            {

                var i = TimeScheduleById_1.configTimeScheduleById.GetConfig(e);
                if (!i) return;
                this.sPd.set(e, i)
            }
        }
        else this.ver();
        return this.sPd.get(e)
    }
    ver()
    {

        let e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.TimeSchedulePath);
        if (PublicUtil_1.PublicUtil.IsUseTempData() || (e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.TimeSchedulePath)), UE.BlueprintPathsLibrary.FileExists(e))
        {

            var i = (0, puerts_1.$ref)("");
            i = (UE.KuroStaticLibrary.LoadFileToString(i, e); i = (0, puerts_1.$unref)(i), JSON.parse(i));
            for (const r of i) this.sPd.set(r.Id, r)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 50, "不存在TimeSchedule.json文件。", ["Path", e])
    }
}
exports.TimeScheduleConfig = TimeScheduleConfig;
//# sourceMappingURL=TimetableConfig.js.map
