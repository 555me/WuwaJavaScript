"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashSkinModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CalabashSkinDefine_1 = require("./CalabashSkinDefine");
class CalabashSkinModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.wBd = new Set, this.LBd = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID
    }
    OnClear() {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1
            .ELocalStoragePlayerKey.CalabashSkinRedDot), !0
    }
    PBd(e) {
        if (ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
                .CalabashSkinRedDot, e)) return !1;
        ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
            .CalabashSkinRedDot, e);
        e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        return e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleSkinRedDotRefresh, e),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HuluSkinRedDotRefresh)), !0
    }
    ABd(e) {
        this.LBd = e
    }
    DBd(e) {
        this.wBd.clear();
        for (const a of e) this.wBd.add(a)
    }
    RemoveCalabashSkinRedDot(e) {
        ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
            .CalabashSkinRedDot, e);
        e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleSkinRedDotRefresh, e), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.HuluSkinRedDotRefresh))
    }
    GetCurrentEquipSkinId() {
        return this.LBd
    }
    GetSkinCountById(e) {
        return this.wBd.has(e) ? 1 : 0
    }
    NotifyCalabashSkinData(e, a) {
        this.ABd(e), this.DBd(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("CalabashSkin", 10, "葫芦皮肤全量推送", [
            "equipSkinId", e
        ], ["skinIdList", a])
    }
    NotifyAddUnlockSkinData(e) {
        for (const a of e) this.wBd.add(a), this.PBd(a);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CalabashSkin", 10, "葫芦皮肤增量推送", ["skinIdList", e])
    }
    NotifyCurrentEquippedSkinId(e) {
        this.ABd(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("CalabashSkin", 10, "葫芦皮肤装备", ["skinId", e])
    }
    CheckCalabashSkinHasRedDotByRoleId(e) {
        return e === ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId() && this
            .CheckCalabashSkinHasRedDot()
    }
    CheckCalabashSkinHasRedDot() {
        for (const e of this.wBd)
            if (ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .CalabashSkinRedDot, e)) return !0;
        return !1
    }
}
exports.CalabashSkinModel = CalabashSkinModel;
//# sourceMappingURL=CalabashSkinModel.js.map
