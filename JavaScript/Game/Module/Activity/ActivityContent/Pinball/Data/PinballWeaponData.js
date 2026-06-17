"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballWeaponData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class PinballWeaponData
{

    constructor()
    {

        this.Id = 0;
        this.IncId = 0;
        this.FuncValue = 0;
        this.RoleId = 0;
        this.MainEntryId = 0;
        this.SubEntryId = 0;
        this.Quality = 0;
        this.Name = "";
        this.Type = 0;
        this.Icon = "";
        this.PropList = [];
        this.IsSelected = !1;
        this.PersonType = 0
    }
    Phrase(t)
    {

        this.Id = t.v9n;
        this.IncId = t.b9n;
        this.FuncValue = t.Vws;
        this.RoleId = t.Q6n;
        this.SubEntryId = t.uPC;
        t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponConfigById(this.Id);
        t ? (this.MainEntryId = t.MainEntry; this.Quality = t.QualityId; this.Name = t.Name; this.Type = t.Type; this.Icon = t.Icon; this.PersonType = t.PersonType; this.PropList.length = 0; this.PropList.push(...t.PropList)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "武器配置不存在", ["Id";
this.Id])
    }
    GetCanDecompose()
    {

        return !this.GetIsLock() && 0 === this.RoleId
    }
    SetIsLock(t)
    {

        t ? this.FuncValue |= 1 : this.FuncValue &= -2
    }
    GetIsLock()
    {

        return 0 < (1 & this.FuncValue)
    }
    GetIsPersonWeapon()
    {

        return 0 < this.PersonType
    }
}
exports.PinballWeaponData = PinballWeaponData;
//# sourceMappingURL=PinballWeaponData.js.map
