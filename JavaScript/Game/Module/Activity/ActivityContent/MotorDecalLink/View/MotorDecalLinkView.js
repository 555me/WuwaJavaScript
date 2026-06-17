"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorDecalLinkView = void 0;
const UE = require("ue"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ItemController_1 = require("../../../../Item/ItemController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    MotorDecalLinkUtil_1 = require("../MotorDecalLinkUtil");
class MotorDecalLinkView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.t4f = void 0, this.mwn = void 0, this.yil = void 0, this.pzC = [], this.ttp =
            0, this.vzC = void 0, this.Elp = void 0, this.DzC = () => {
                MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("GotoRewardView"), UiManager_1.UiManager.OpenView(
                    "MotorDecalLinkRewardView", this.yil)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, () => {
                this.IzC(-1)
            }],
            [8, () => {
                this.IzC(1)
            }],
            [1, () => {
                this.itp(0)
            }],
            [11, () => {
                this.itp(this.ttp)
            }]
        ]
    }
    async OnBeforeStartAsync() {
        var i, t = this.ActivityBaseData?.Id;
        void 0 !== t && (i = [], t = ActivityControllerHolder_1.ActivityControllerHolder
            .MotorDecalLinkController?.RequestRandomMotorIpAndRefreshView(t), i.push(t), this.t4f =
            new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.t4f.SetData(this
                .ActivityBaseData), this.t4f.SetClickFunc(this.DzC), i.push(this.t4f
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), (t = this.GetHorizontalLayout(9)) && (this.mwn = new GenericLayout_1
                .GenericLayout(t, () => new MotorDecalLinkViewDotItem)), await Promise.all(i), this.t4f
            .SetBtnText("MotorLinkage_ProceedBtn_Text"), this.Elp = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetItem(12)))
    }
    OnStart() {
        var i = this.ActivityBaseData;
        i && (ActivityControllerHolder_1.ActivityControllerHolder.MotorDecalLinkController?.OnFirstRead(i.Id),
            this.OnRefreshView())
    }
    OnRefreshView() {
        var i = this.ActivityBaseData;
        i && i.MainViewModel && (this.yil = i.MainViewModel, this.bl(i.MainViewModel))
    }
    bl(i) {
        this.LzC(i), this.GetText(4)
            ?.SetText(i.ProgressText);
        var t, e, r = i.GetCurrentIpViewModel();
        r && (t = void 0 === this.vzC || this.vzC !== r.IpId, this.vzC = r.IpId, this.t4f
            ?.SetFunctionRedDotVisible(i.HasRewardCanReceive), this.bzC(r), i = this.GetTexture(6), e = r
            .GetNameLogoPath(), this.SetTextureByPath(e, i), MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug(
                "LinkView Logo", ["nameLogoPath", e]), i = this.GetTexture(5), this.SetTextureByPath(r
                .MainPicturePath, i), MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("LinkView MainPicture",
                ["mainPicturePath", r.MainPicturePath]), t) && this.Elp?.PlayLevelSequenceByName("Sle")
    }
    bzC(i) {
        var i = i.DecalTexturePaths ?? [],
            t = 2 <= i.length,
            e = t ? i[0] : "",
            i = t ? i[1] : i[0];
        this.ttp = t ? 1 : 0, this.GetButton(1)
            ?.RootUIComp.SetUIActive(t), t && this.SetTextureByPath(e, this.GetTexture(2)), this
            .SetTextureByPath(i, this.GetTexture(3))
    }
    LzC(t) {
        if (this.mwn) {
            var e = t.IpList.length;
            this.pzC.length !== e && (this.pzC.length = e, this.pzC.fill(!1));
            for (let i = 0; i < e; i++) this.pzC[i] = i === t.CurrentIpIndex;
            this.mwn.RefreshByData(this.pzC)
        }
    }
    IzC(i) {
        this.yil && (this.yil.MoveSelectIpIndex(i), this.OnRefreshView())
    }
    itp(i) {
        var t = this.yil?.GetCurrentIpViewModel();
        t && (t = t.StickerList[i], ItemController_1.ItemController.OpenItemTipsByItemId(t, !1))
    }
}
exports.MotorDecalLinkView = MotorDecalLinkView;
class MotorDecalLinkViewDotItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(i, t, e) {
        this.GetItem(0)
            .SetUIActive(i)
    }
}
//# sourceMappingURL=MotorDecalLinkView.js.map
