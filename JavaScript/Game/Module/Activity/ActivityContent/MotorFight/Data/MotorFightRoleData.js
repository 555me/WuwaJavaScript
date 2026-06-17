"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightRoleData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class MotorFightRoleData {
    constructor(e) {
        this.Lo = void 0, this.P4e = !1, this.Lo = e
    }
    set IsUnLock(e) {
        this.P4e = e
    }
    get IsUnLock() {
        return this.P4e
    }
    get HasRedDot() {
        var e;
        return !(!this.IsUnLock || 0 === this.ConditionId || (e = LocalStorage_1.LocalStorage.GetPlayer(
            LocalStorageDefine_1.ELocalStoragePlayerKey.MotorFightRoleClicked)) && e.has(this.Id))
    }
    ReadRedDot() {
        var e;
        this.IsUnLock && ((e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .MotorFightRoleClicked)) ? (e.add(this.Id), LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.MotorFightRoleClicked, e)) : LocalStorage_1
            .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorFightRoleClicked, new Set([
                this.Id
            ])))
    }
    get Id() {
        return this.Lo.Id
    }
    get RoleName() {
        var e = this.Lo.TrialRole,
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        return t ? t.Name : (Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗角色不存在", [
            "roleId", e
        ]), "")
    }
    get TrialRoleId() {
        return this.Lo.TrialRole
    }
    get GenreDesc() {
        return this.Lo.GenreDesc
    }
    get BuffName() {
        return this.Lo.BuffName
    }
    get BuffDesc() {
        return this.Lo.BuffDesc
    }
    get BuffDescParams() {
        return this.Lo.BuffDescParam
    }
    get RoleTexture() {
        return this.Lo.RolePicture
    }
    get ConditionId() {
        return this.Lo.UnlockCondition
    }
    get AnimPath() {
        return this.Lo.MotorStandAnimPath
    }
}
exports.MotorFightRoleData = MotorFightRoleData;
//# sourceMappingURL=MotorFightRoleData.js.map
