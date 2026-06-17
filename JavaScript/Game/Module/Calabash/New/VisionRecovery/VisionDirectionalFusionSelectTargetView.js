"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionDirectionalFusionSelectTargetView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionDirectionalFusionSelectTargetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qc_ = void 0, this.HSg = 0, this.ebl = void 0, this.jSg = () => {
            var i = new SelectTargetItem;
            return i.OnClickToggleCallBack = this.$Sg, i
        }, this.Pwe = () => {
            ModelManager_1.ModelManager.CalabashModel.SetDirectionalFusionTargetFetter(this.HSg), this
                .CloseMe()
        }, this.$Sg = (i, e) => {
            i <= 0 ? (this.HSg = i, this.ebl = void 0, this.ZGe()) : this.HSg !== i && (this.ebl
                ?.SetToggleStateForce(0), this.ebl = e, this.HSg = i, this.ZGe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UIGridLayout],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.Pwe]
        ]
    }
    OnStart() {
        this.Qc_ = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.jSg);
        var i = [];
        for (const e of ConfigManager_1.ConfigManager.CalabashConfig.GetPhantomDirectRefiningAll() ?? []) i
            .push(e.FetterGroup);
        i.sort((i, e) => {
            var t = ModelManager_1.ModelManager.PhantomBattleModel.GetFetterGroupMonsterIdArray(i),
                t = ModelManager_1.ModelManager.PhantomBattleModel
                .GetMonsterFindCountByMonsterIdArrayWithoutCost4(t) <= 0 ? 0 : 1,
                s = ModelManager_1.ModelManager.PhantomBattleModel.GetFetterGroupMonsterIdArray(e),
                s = ModelManager_1.ModelManager.PhantomBattleModel
                .GetMonsterFindCountByMonsterIdArrayWithoutCost4(s) <= 0 ? 0 : 1;
            return t != s ? s - t : e - i
        }), this.Qc_.RefreshByData(i, () => {
            this.ZGe()
        })
    }
    ZGe() {
        this.GetButton(1)
            .SetSelfInteractive(0 < this.HSg)
    }
}
exports.VisionDirectionalFusionSelectTargetView = VisionDirectionalFusionSelectTargetView;
class SelectTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.WSg = 0, this.OnClickToggleCallBack = void 0, this.kqe = i => {
            1 === i ? this.OnClickToggleCallBack?.(this.WSg, this.GetExtendToggle(1)) : this
                .OnClickToggleCallBack?.(0, this.GetExtendToggle(1))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    Refresh(i, e, t) {
        this.WSg = i;
        var i = ModelManager_1.ModelManager.PhantomBattleModel.GetFetterGroupMonsterIdArray(this.WSg),
            i = ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterFindCountByMonsterIdArrayWithoutCost4(
                i),
            s = this.WSg === ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup,
            i = (i <= 0 ? this.GetExtendToggle(1)
                .SetToggleState(2) : this.GetExtendToggle(1)
                .SetToggleState(s ? 1 : 0, !0), ConfigManager_1.ConfigManager.PhantomBattleConfig
                .GetFetterGroupById(this.WSg));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.FetterGroupName), this.SetTextureByPath(i
            .FetterElementPath, this.GetTexture(2))
    }
}
//# sourceMappingURL=VisionDirectionalFusionSelectTargetView.js.map
