"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventToggleMapMarkState = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventToggleMapMarkState extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.tUe = e => {
            "WorldMapView" === e && (this.Finish(), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CloseView, this.tUe))
        }
    }
    ExecuteNew(e, r) {
        var t = e;
        if (t) switch (t.Type) {
            case IAction_1.EMapMarkState.Show:
                var a = t;
                if (this.iUe(a.MarkId) && a.IsFocusOnFirstShow) {
                    var o = ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(a.MarkId);
                    if (o.ShowFlag !== Protocol_1.Aki.Protocol.U5s.Proto_Hide && o.NeedFocus) {
                        o.NeedFocus = !1;
                        o = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a.MarkId);
                        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("Map", 49,
                            "缺少MapMark表缺少地图配置", ["MarkId", a.MarkId]), void this.Finish();
                        a = {
                            MarkId: a.MarkId,
                            MarkType: o.ObjectType,
                            IsNotFocusTween: !0
                        };
                        if (UiManager_1.UiManager.OpenView("WorldMapView", a, () => {
                                ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(
                                        0, "LevelEventToggleMapMarkState"), this.IsAsync ||
                                    EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView,
                                        this.tUe)
                            }), !this.IsAsync) return
                    }
                }
                break;
            case IAction_1.EMapMarkState.Hide:
                this.iUe(t.MarkId)
        }
        this.Finish()
    }
    iUe(e) {
        return -1 === ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e)
            ?.ShowCondition
    }
}
exports.LevelEventToggleMapMarkState = LevelEventToggleMapMarkState;
//# sourceMappingURL=LevelEventToggleMapMarkState.js.map
