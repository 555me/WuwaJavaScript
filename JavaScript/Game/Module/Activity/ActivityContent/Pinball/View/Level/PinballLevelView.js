"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLevelView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../../Core/Common/Info"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballMainChapterItem_1 = require("../Main/PinballMainChapterItem"),
    PinballMainChildViewBase_1 = require("../Main/PinballMainChildViewBase"),
    PinballCowLevelItem_1 = require("./PinballCowLevelItem"),
    PinballLevelInfoPanel_1 = require("./PinballLevelInfoPanel"),
    PinballLevelItem_1 = require("./PinballLevelItem");
class PinballLevelView extends PinballMainChildViewBase_1.PinballMainChildViewBase {
    constructor() {
        super(...arguments), this.ekC = void 0, this.skC = void 0, this.akC = void 0, this.hkC = void 0, this.lkC = void 0, this._kC = void 0, this.ukC = void 0, this.Jj1 = (i, e, t) => {
            this.ukC && this.ukC.SetToggleState(0), this.ukC = t, this.ukC.SetToggleState(1), this.ekC.Refresh(e), this.ViewModel.SetSelectLevelData(i);
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i.LevelId);
            const s = 2 !== i.PassStatus,
                n = 0 < t.ShowRoleId;
            n && (e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(t.ShowRoleId), i = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e.RoleId), e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Pinball_Level_UnlockCharacter", e)), this.P3l(t.ShowRoleId, "Idle_Fight", !0, () => {
                this.GetText(2).SetUIActive(!s && n), this.GetItem(11).SetUIActive(n), this.GetItem(3).SetUIActive(s && n)
            })
        }, this.plo = () => {
            var i;
            this.ViewModel.ClearSelectLevelData(), 1 < this.RootView.GetChildViewStackNum() ? this.BackToLastView() : (i = new UiAsyncTask_1.UiAsyncTask("PinballLevelViewToMainView", async () => {
                await this.CloseMeAsync(), this.OpenChildView("PinballMainView")
            }), this.RunAsyncTask(i))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.SpineSkeletonAnimationComponent],
            [2, UE.UIText],
            [3, UE.UIItem],
            [11, UE.UIItem],
            [4, UE.SpineSkeletonAnimationComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ekC = new PinballLevelInfoPanel_1.PinballLevelInfoPanel, this.skC = new PinballMainChapterItem_1.PinballMainChapterItem, this.akC = new PinballLevelItem_1.PinballLevelItem, this.hkC = new PinballLevelItem_1.PinballLevelItem, this.lkC = new PinballLevelItem_1.PinballLevelItem, this._kC = new PinballCowLevelItem_1.PinballCowLevelItem, this.akC.OnTogLevelClick = this.Jj1, this.hkC.OnTogLevelClick = this.Jj1, this.lkC.OnTogLevelClick = this.Jj1, this._kC.OnTogLevelClick = this.Jj1, await Promise.all([this.ekC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.skC.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.akC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.hkC.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.lkC.CreateThenShowByActorAsync(this.GetItem(7).GetOwner()), this._kC.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())]), this.dkC()
    }
    async OnPlayingStartSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskShow")
    }
    OnBeforeShow() {
        this.zNC(), this.iHd()
    }
    async OnPlayingCloseSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskHide")
    }
    zNC() {
        var i;
        this.ViewModel && (i = this.ViewModel.GetChapterData(), i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(i.ChapterId), this.ViewModel.SetViewTitle?.(i.Name), this.ViewModel.SetViewHelpId?.(PinballDefine_1.PINBALL_MAIN_LEVEL_HELP), this.ViewModel.SetOverrideCloseFunc(this.plo), this.ViewModel.ChangePlanetTexture?.(i.PlanetBg), this.ViewModel.ChangePlanetMaskTexture?.(i.PlanetMaskBg), this.ViewModel.ChangePlanetSwitchTexture?.(i.PlanetBg))
    }
    dkC() {
        var i = this.ViewModel.GetChapterData();
        i && (this.skC.Refresh(i), this.skC.SetProgressActive(!1))
    }
    iHd() {
        var e = this.ViewModel.GetLevelDataList(),
            i = this.ViewModel.GetSelectLevelData(),
            t = this.wKC(e),
            s = i || t,
            n = [this.akC, this.hkC, this.lkC, this._kC];
        for (let i = 0; i < e.length; i++) {
            var a = e[i],
                l = n[i];
            l && (l.Refresh(a), a.LevelId === s.LevelId) && (l.SelectLevel(), Info_1.Info.IsInGamepad()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(l.GetRootItem(), !0, !0)
        }
    }
    wKC(i) {
        let e = void 0;
        for (const t of i) {
            if (2 === t.PassStatus) {
                e = t;
                break
            }
            0 === t.PassStatus || e && 2 !== t.LevelShowType || (e = t)
        }
        return e ?? i[i.length - 1]
    }
    P3l(i, e, t, s) {
        if (i <= 0) s?.();
        else {
            const n = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(i);
            n && (i = new UiAsyncTask_1.UiAsyncTask("PinballLevelRoleSpine", async () => {
                await this.SetSpineAssetByPath(n.SpineAtlasPath, n.SpineSkeletonDataPath, this.GetSpine(1)), this.GetSpine(1).SetAnimation(0, e, t), s?.()
            }), this.RunAsyncTask(i))
        }
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if ("Level" === i[0]) return this.ekC.GetGuideUiItemAndUiItemForShowEx(i.slice(1))
    }
}
exports.PinballLevelView = PinballLevelView;
//# sourceMappingURL=PinballLevelView.js.map