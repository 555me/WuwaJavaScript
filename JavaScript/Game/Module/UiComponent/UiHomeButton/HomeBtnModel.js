"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HomeBtnModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiModel_1 = require("../../../Ui/UiModel");
class HomeBtnModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.dQc = !0, this.vLd = new Map, this.K9d = new Set, this.lnm = e => {
            this.dQc = e
        }
    }
    OnInit() {
        return EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.BtnStateUpdate, this.lnm),
            !0
    }
    get EnableHomeBtnLogic() {
        if (!this.dQc) return !1;
        for (const e of UiModel_1.UiModel.NormalStack)
            if (0 === ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(e.Info.Name)
                ?.HomeBtnShowType) return Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87,
                "当前有UI界面不支持显示Home键", ["ViewName:", e.Info.Name]), !1;
        for (const t of UiModel_1.UiModel.PopList)
            if (0 === ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(t.Info.Name)
                ?.HomeBtnShowType) return Log_1.Log.CheckInfo() && Log_1.Log.Info("HomeBtn", 87,
                "当前有UI界面不支持返回主界面", ["ViewName:", t.Info.Name]), !1;
        return !0
    }
    GetShowHomeBtn(e) {
        var t;
        return !!this.dQc && (void 0 !== (t = this.vLd.get(e)) ? t : (t = ConfigManager_1.ConfigManager
            .UiViewConfig.GetUiShowConfig(e)) ? 1 === t.HomeBtnShowType : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("HomeBtn", 87, "未找到UI界面配置", ["ViewName:", e]), !1))
    }
    set EnableHomeBtnFunction(e) {
        this.dQc = e
    }
    get EnableHomeBtnFunction() {
        return this.dQc
    }
    GmSetHomeBtnShow(e, t) {
        this.vLd.set(e, t)
    }
    AddViewNameToNoFindComponent(e) {
        this.K9d.add(e)
    }
    GetNeedFindComponent(e) {
        return !this.K9d.has(e)
    }
    OnClear() {
        return EventSystem_1.EventSystem.RemoveWithTarget(this, EventDefine_1.EEventName.BtnStateUpdate, this
            .lnm), this.vLd.clear(), this.K9d.clear(), !0
    }
}
exports.HomeBtnModel = HomeBtnModel;
//# sourceMappingURL=HomeBtnModel.js.map
