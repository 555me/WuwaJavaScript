"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleHeadStateManager = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    PinballBattlePlayerHpBar_1 = require("../../Module/GameMainView/PinballBattle/HeadState/PinballBattlePlayerHpBar"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    headUiTypeDefine = new Map([
        [6, {
            Class: PinballBattlePlayerHpBar_1.PinballBattlePlayerHpBar,
            ResourceId: "UiItem_FlipperHP"
        }]
    ]);
class PinballBattleHeadStateManager {
    constructor() {
        this.rlt = new Map, this.ult = void 0
    }
    Init() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("HeadStateScaleCurvePath");
        this.ult = ResourceSystem_1.ResourceSystem.Load(e, UE.CurveFloat)
    }
    Clear() {
        for (const e of this.rlt.values()) e.Destroy();
        this.rlt.clear()
    }
    UpdateHeadState(e) {
        switch (e.ActionType) {
            case 0:
            case 1:
                this.QgC(e);
                break;
            case 2:
                this.XgC(e)
        }
    }
    QgC(e) {
        let a = this.rlt.get(e.EntityId);
        if (!a) {
            if (!(a = this.YgC(e))) return;
            this.rlt.set(e.EntityId, a)
        }
        a.UpdateByHeadInfo(e)
    }
    XgC(e) {
        var a = this.rlt.get(e.EntityId);
        a && (a.DestroyAsync(), this.rlt.delete(e.EntityId))
    }
    YgC(e) {
        var a, t = headUiTypeDefine.get(e.HeadUiType);
        if (t) return (a = new t.Class)
            .InitScaleCurve(this.ult), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t
                .ResourceId), a.CreateThenShowByPathAsync(t, UiLayer_1.UiLayer.WorldSpaceUiRootItem, !0), a;
        Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
            `未注册的头部状态UI类型！EntityId: ${e.EntityId} HeadUiType: ` + e.HeadUiType)
    }
}
exports.PinballBattleHeadStateManager = PinballBattleHeadStateManager;
//# sourceMappingURL=PinballBattleHeadStateManager.js.map
