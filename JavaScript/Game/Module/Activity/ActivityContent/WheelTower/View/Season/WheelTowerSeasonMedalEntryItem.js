"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonMedalEntryItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    WheelTowerUtil_1 = require("../../WheelTowerUtil"),
    ACTIVE_SCALE = 1,
    DIM_SCALE = .85,
    MAX_DISPLAY_COUNT = 2,
    leftHighlightColor = UE.Color.FromHex("FFFFFF"),
    rightHighlightColor = UE.Color.FromHex("FDFDBE");
class WheelTowerSeasonMedalEntryItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Qnv = void 0, this.Xnv = void 0, this.Yda = () => {
            UiManager_1.UiManager.CloseView("WheelTowerSeasonRewardView"), ActivityControllerHolder_1
                .ActivityControllerHolder.WheelTowerController.OpenSeasonMedalView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [1, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.Yda]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qnv = new WheelTowerSeasonMedalPreviewItem, this.Xnv = new WheelTowerSeasonMedalPreviewItem,
            await Promise.all([this.Qnv.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.Xnv.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())])
    }
    Refresh(t) {
        t = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(t, 0);
        if (0 === t.length) this.SetUiActive(!1);
        else {
            this.SetUiActive(!0);
            var r = t[0],
                t = t.length >= MAX_DISPLAY_COUNT ? t[1] : void 0,
                s = (this.GetItem(2)
                    ?.SetUIActive(void 0 !== r), this.GetItem(1)
                    ?.SetUIActive(void 0 !== t), r.IsMaxLevel),
                o = t?.IsMaxLevel ?? !0;
            let e = !1,
                i = !1;
            s ? void 0 === t || o || (i = !0) : e = !0, this.Qnv.Refresh(r, e, leftHighlightColor), void 0 !==
                t && this.Xnv.Refresh(t, i, rightHighlightColor), this.Ynv(e, i, void 0 !== t);
            s = e ? r : i ? t : t ?? r;
            this.znv(s)
        }
    }
    Ynv(e, i, t) {
        var r, s = this.GetItem(2),
            o = this.GetItem(1);
        s && o && (r = e ? ACTIVE_SCALE : DIM_SCALE, s.SetUIRelativeScale3D(new UE.Vector(r, r, 1)), t) && (r =
            i ? ACTIVE_SCALE : DIM_SCALE, o.SetUIRelativeScale3D(new UE.Vector(r, r, 1)), e ? (s
                .SetHierarchyIndex(1), o.SetHierarchyIndex(0)) : i && (o.SetHierarchyIndex(1), s
                .SetHierarchyIndex(0)))
    }
    znv(e) {
        var i = WheelTowerUtil_1.WheelTowerUtil.GetLastMedalConfigByGroupId(e.GroupId),
            i = (i && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Desc), Math.max(e.CurrentTarget,
                1)),
            i = e.IsMaxLevel ? 1 : Math.min(e.Progress / i, 1);
        this.GetText(4)
            ?.SetText(e.Progress + "/" + e.CurrentTarget), this.GetTexture(5)
            ?.SetFillAmount(i)
    }
}
exports.WheelTowerSeasonMedalEntryItem = WheelTowerSeasonMedalEntryItem;
class WheelTowerSeasonMedalPreviewItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture]
        ]
    }
    Refresh(e, i, t) {
        var r = WheelTowerUtil_1.WheelTowerUtil.GetLastMedalConfigByGroupId(e.GroupId),
            r = (r && (this.SetTextureByPath(r.Icon, this.GetTexture(1)), this.SetTextureByPath(r.Background,
                this.GetTexture(0))), this.GetTexture(2));
        r?.SetUIActive(i), i && r?.SetColor(t), this.GetTexture(3)
            ?.SetUIActive(!e.IsMaxLevel)
    }
}
//# sourceMappingURL=WheelTowerSeasonMedalEntryItem.js.map
