"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordPopupView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    LoopScrollSmallItemGrid_1 = require("../../../../Common/SmallItemGrid/LoopScrollSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    WheelTowerScoreItem_1 = require("../Component/WheelTowerScoreItem");
class WheelTowerRecordPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.w0f = void 0, this.L0f = void 0, this.P0f = void 0, this.osa = void 0, this
            .rsa = void 0, this.rki = () => {
                this.rsa?.(), this.CloseMe()
            }, this.p5t = () => {
                this.osa?.(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.rki],
            [7, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.w0f = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), () => new ScoreItem, void 0);
        var e = [];
        this.L0f = new TeamItem, e.push(this.L0f.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner())), this.P0f = new TeamItem, e.push(this.P0f.CreateThenShowByActorAsync(this.GetItem(
                5)
            .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        var e = this.OpenParam,
            t = (this.osa = e.OnClickConfirm, this.rsa = e.OnClickCancel, e.IsEndless ?
                "WheelBattleMode_Endless" : "WheelBattleMode_Normal");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelTowerRecordPopup_Title", MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew(t), e.Round.toString()), this.A0f(e), this.L0f?.Refresh(e
            .BeforeData.TeamRoleIdList, e.BeforeData.BuffId), this.P0f?.Refresh(e.AfterData.TeamRoleIdList,
            e.AfterData.BuffId), ModelManager_1.ModelManager.WheelTowerModel.BlockEndlessUnlockTips = !1
    }
    A0f(e) {
        e = [{
            Title: "WheelTowerRecordPopupScore",
            ScoreOld: e.BeforeData.RoundScore,
            ScoreNew: e.AfterData.RoundScore,
            NeedScoreIcon: !1
        }, {
            Title: "WheelTowerRecordPopupTotalScore",
            ScoreOld: e.BeforeData.TotalScore,
            ScoreNew: e.AfterData.TotalScore,
            NeedScoreIcon: !0
        }, {
            Title: "WheelTowerRecordPopupScoreRecord",
            ScoreOld: e.BeforeData.ScoreRecord,
            ScoreNew: e.AfterData.ScoreRecord,
            NeedScoreIcon: !0
        }];
        this.w0f?.RefreshByData(e)
    }
}
exports.WheelTowerRecordPopupView = WheelTowerRecordPopupView;
class ScoreItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    Refresh(e, t, i) {
        var r;
        this.GetText(0)
            ?.ShowTextNew(e.Title), this.GetText(1)
            ?.SetText(e.ScoreOld.toString()), this.GetText(2)
            ?.SetText(e.ScoreNew.toString()), e.NeedScoreIcon && (r = new WheelTowerScoreItem_1
                .WheelTowerScoreItem(this, this.GetItem(3)), e = ModelManager_1.ModelManager.WheelTowerModel
                .GetTotalScoreLevel(e.ScoreNew), r.Refresh(e), this.GetItem(4)
                ?.SetUIActive(2 < e))
    }
}
class TeamItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tFe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), () => new RoleGridItem,
            void 0)
    }
    Refresh(e, t) {
        this.tFe?.RefreshByData(e);
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(t);
        this.SetTextureShowUntilLoaded(e.Icon, this.GetTexture(2))
    }
}
class RoleGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    OnStart() {
        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(e, t, i) {
        var e = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e),
            r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e),
            e = {
                Type: 2,
                Data: r,
                ItemConfigId: e,
                SkinId: r.GetRoleConfig()
                    .SkinId,
                BottomText: r.GetName(),
                ElementId: r.GetRoleConfig()
                    .ElementId
            };
        this.SetUseFixedAsync(!0), this.Apply(e)
    }
}
//# sourceMappingURL=WheelTowerRecordPopupView.js.map
