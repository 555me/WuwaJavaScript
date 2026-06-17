"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopUpLevelTogItem = exports.CoopUpGrateView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class CoopUpGrateView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.CNe = void 0, this.dFe = void 0, this.oEC = void 0,
            this.nEC = void 0, this.sEC = void 0, this.aEC = void 0, this.hEC = void 0, this.lEC = [], this
            .OnClickGoBtn = () => {
                var i = this.CNe?.GetRoleCurCoopLevel(this.dFe),
                    t = this.CNe?.GetRoleCurCoopLevelId(this.dFe),
                    i = {
                        ActivityData: this.CNe,
                        Index: this.CNe.GetRoleIndexByRoleId(this.dFe),
                        Level: i,
                        LevelId: t,
                        IsOpenByUpGradeView: !0
                    };
                this.CloseMe(), UiManager_1.UiManager.OpenView("CoopRoleSelectView", i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.OnClickGoBtn]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.oEC = new CoopUpLevelTogItem, this.nEC = new CoopUpLevelTogItem, this.sEC = new CoopUpLevelTogItem,
            this.aEC = new CoopUpLevelTogItem, this.hEC = new CoopUpLevelTogItem, this.lEC = [this.oEC, this
                .nEC, this.sEC, this.aEC, this.hEC
            ], i.push(this.oEC.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), i.push(this.nEC.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), i.push(this.sEC.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), i.push(this.aEC.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), i.push(this.hEC.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), await Promise.all(i)
    }
    OnStart() {
        if (this.CNe = this.OpenParam.ActivityData, this.dFe = this.OpenParam.RoleId, this.dFe) {
            var i = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(this.dFe),
                i = (i?.LevelUpRolePortrait && this.SetTextureByPath(i.LevelUpRolePortrait, this.GetTexture(0)),
                    this.CNe?.GetRoleCurCoopLevelId(this.dFe));
            if (!i) return;
            i = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(i);
            i?.LevelUpText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i.LevelUpText), i
                ?.LevelUpTitleText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i.LevelUpTitleText)
        }
        this._EC()
    }
    _EC() {
        var i = this.CNe?.GetRoleData(this.dFe);
        if (i) {
            var t = i.LevelUpViewShowType,
                e = i.GetCoopLevelDataList();
            switch (t) {
                case 1:
                    this.uEC(e);
                    break;
                case 5:
                    this.cEC(e)
            }
        }
    }
    uEC(i) {
        this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!0), this.GetItem(5)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), 0 < i.length && this.sEC.RefreshView(i[0])
    }
    cEC(t) {
        this.GetItem(2)
            .SetUIActive(!0), this.GetItem(3)
            .SetUIActive(!0), this.GetItem(4)
            .SetUIActive(!0), this.GetItem(5)
            .SetUIActive(!0), this.GetItem(6)
            .SetUIActive(!0);
        for (let i = 0; i < t.length; i++) {
            var e = t[i];
            this.lEC[i].RefreshView(e)
        }
    }
}
exports.CoopUpGrateView = CoopUpGrateView;
class CoopUpLevelTogItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIArtText],
            [5, UE.UIArtText],
            [6, UE.UIArtText]
        ]
    }
    RefreshView(i) {
        var t = i.State;
        this.GetItem(3)
            .SetUIActive(1 === t), this.GetItem(0)
            .SetUIActive(1 === t), this.GetItem(1)
            .SetUIActive(0 === t), this.GetItem(2)
            .SetUIActive(2 <= t), this.SetRomaNumArtTxt(i.Level)
    }
    SetRomaNumArtTxt(i) {
        this.GetArtText(5)
            .SetText(i.toString()), this.GetArtText(6)
            .SetText(i.toString()), this.GetArtText(4)
            .SetText(i.toString())
    }
}
exports.CoopUpLevelTogItem = CoopUpLevelTogItem;
//# sourceMappingURL=CoopUpGrateView.js.map
