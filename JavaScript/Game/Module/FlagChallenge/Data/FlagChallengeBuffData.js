"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeBuffData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class FlagChallengeBuffData
{

    constructor(e)
    {

        this.Id = void 0;
        this.Config = void 0;
        this.Ayu = 0;
        this.Pyu = 0;
        this.Xy = 0;
        this.SaC = !1;
        this.Id = e;
        this.Config = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleBuffConfig(e);
        this.Pyu = this.Config.Level
    }
    set IsSelected(e)
    {

        this.SaC = e
    }
    get IsSelected()
    {

        return this.SaC
    }
    GetBuffStatus()
    {

        var e = this.Config.ActivityId;
        t = this.Config.Level;
        s = ModelManager_1.ModelManager.FlagChallengeModel.GetCalculatedLevel(e);
        return t <= s ? 1 : t <= s + ModelManager_1.ModelManager.FlagChallengeModel.GetTempLevel(e) ? 2 : 0
    }
    IsNotActive()
    {

        return 0 === this.GetBuffStatus()
    }
    IsActive()
    {

        return 1 === this.GetBuffStatus()
    }
    IsTempActive()
    {

        return 2 === this.GetBuffStatus()
    }
    IsActiveOrTempActive()
    {

        return this.IsActive() || this.IsTempActive()
    }
    SetStartLevel(e)
    {

        this.Ayu = e
    }
    GetStartLevel()
    {

        return this.Ayu
    }
    GetEndLevel()
    {

        return this.Pyu
    }
    SetIndex(e)
    {

        this.Xy = e
    }
    GetIndex()
    {

        return this.Xy
    }
}
exports.FlagChallengeBuffData = FlagChallengeBuffData;
//# sourceMappingURL=FlagChallengeBuffData.js.map
