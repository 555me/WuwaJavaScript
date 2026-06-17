"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FriendSearchView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ButtonAndSpriteItem_1 = require("../../Common/Button/ButtonAndSpriteItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    FriendController_1 = require("../FriendController"),
    FriendItem_1 = require("./FriendItem");
class FriendSearchView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.n9t = void 0, this.s9t = [], this.Zxa = 0, this.a9t = void 0, this.ePa =
    () => {
            this.Zxa = 0 === this.Zxa ? 1 : 0, this.tPa(), this.Nah(), this.AA0(), this.Iwn()
        }, this.fGe = () => {
            return new FriendItem_1.FriendItem(this.Info.Name)
        }, this.h9t = () => {
            this.a9t && ("" === this.GetInputText(0)
                .GetText() ? (this.a9t.RefreshSprite("SP_Paste"), this.a9t.BindCallback(this.QAt)) : (
                    this.a9t.RefreshSprite("SP_Clear"), this.a9t.BindCallback(this.KAt)))
        }, this.KAt = () => {
            this.GetInputText(0)
                .SetText(""), this.h9t()
        }, this.QAt = () => {
            if (Platform_1.Platform.IsCloudGame()) {
                const i = this.GetInputText(0);
                let e;
                const r = (0, puerts_1.$ref)("");
                UE.KuroCloudGameWrapper.ClipBoardPaste(), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    UE.LGUIBPLibrary.ClipBoardPaste(r), e = (0, puerts_1.$unref)(r), i.SetText(e),
                        this.h9t()
                }, 200)
            } else {
                var e = this.GetInputText(0),
                    t = (0, puerts_1.$ref)("");
                UE.LGUIBPLibrary.ClipBoardPaste(t), t = (0, puerts_1.$unref)(t), e.SetText(t), this.h9t()
            }
        }, this.l9t = () => {
            var e = ModelManager_1.ModelManager.FriendModel,
                e = (e.ClearApplyFriendList(), e.ClearApproveFriendList(), e.ClearRefuseFriendList(), this
                    .GetInputText(0)
                    .GetText());
            0 < e.length && (0 === this.Zxa ? FriendController_1.FriendController
                .RequestSearchPlayerBasicInfo(Number(e)) : FriendController_1.FriendController
                .RequestSearchPlayerBasicInfoBySdkId(e))
        }, this._9t = e => {
            this.s9t = FriendController_1.FriendController.CreateFriendItemSt([e], 0), this.u8t()
        }, this.u9t = e => {
            this.s9t = FriendController_1.FriendController.CreateFriendItemSt([e], 1), this.u8t()
        }, this.c9t = (e, t) => {
            this.s9t = FriendController_1.FriendController.CreateFriendItemSt(t, e), this.u8t()
        }, this.m9t = t => {
            for (let e = 0; e < this.s9t.length; e++)
                if (this.s9t[e].Id === t) return void this.n9t.UnsafeGetGridProxy(e)
                    ?.RefreshMute()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITextInputComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UILoopScrollViewComponent],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UISprite]
        ], this.BtnBindInfo = [
            [2, this.l9t],
            [6, this.ePa]
        ]
    }
    AA0() {
        var e, t;
        1 === this.Zxa ? (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartySearchColor(0), t =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartySearchColor(1), this.GetSprite(10)
            .SetColor(UE.Color.FromHex(e)), this.GetSprite(11)
            .SetColor(UE.Color.FromHex(t))) : (this.GetSprite(10)
            .SetColor(UE.Color.FromHex("E8E8E6FF")), this.GetSprite(11)
            .SetColor(UE.Color.FromHex("FFFFFFFF")))
    }
    Nah() {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.SupportSwitchFriendSearchByThirdPartyId()) {
            let e = "";
            1 === this.Zxa ? Info_1.Info.IsPs5Platform() ? e = "Search_PSN_ID_Tips" : Info_1.Info
                .IsXboxPlatform() && (e = "Search_Xbox_ID_Tips") : 0 === this.Zxa && (e = "Search_UID_Tips"),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), e)
        } else LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Search_UID_Tips")
    }
    Iwn() {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.SupportSwitchFriendSearchByThirdPartyId()) {
            let e = "";
            1 === this.Zxa ? Info_1.Info.IsPs5Platform() ? e = "Search_PSN_ID_Result" : Info_1.Info
                .IsXboxPlatform() && (e = "Search_Xbox_ID_Result") : 0 === this.Zxa && (e =
                "Search_UID_Result"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e)
        } else LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Search_UID_Result")
    }
    tPa() {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.SupportSwitchFriendSearchByThirdPartyId()) {
            this.GetButton(6)
                .RootUIComp.SetUIActive(!0);
            let e = "";
            1 === this.Zxa ? Info_1.Info.IsPs5Platform() ? e = "PlayStationSearch" : Info_1.Info
                .IsXboxPlatform() && (e = "XboxSearch") : 0 === this.Zxa && (e = "NormalSearch"), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(7), e)
        } else this.GetButton(6)
            .RootUIComp.SetUIActive(!1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SearchPlayerInfo, this._9t), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ApplicationSent, this.u9t), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ApplicationHandled, this.c9t), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnAddMutePlayer, this.m9t), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnRemoveMutePlayer, this.m9t)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SearchPlayerInfo, this._9t), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ApplicationSent, this.u9t), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ApplicationHandled, this.c9t), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnAddMutePlayer, this.m9t), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnRemoveMutePlayer, this.m9t)
    }
    async OnBeforeStartAsync() {}
    OnStart() {
        var e = !Info_1.Info.IsHomeConsolePlatform(),
            e = (e && (this.a9t = new ButtonAndSpriteItem_1.ButtonAndSpriteItem(this.GetItem(1))), this.GetItem(
                    1)
                ?.SetUIActive(e), this.GetItem(3)),
            e = (this.n9t = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4), e
                .GetOwner(), this.fGe, !0), this.GetInputText(0)
                .OnTextChange.Bind(this.h9t), ModelManager_1.ModelManager.FriendModel);
        e.ClearFriendSearchResults(), this.s9t = FriendController_1.FriendController.CreateFriendItemSt(e
            .GetFriendSearchResultListIds(), 0), this.u8t()
    }
    OnAfterHide() {
        var e = ModelManager_1.ModelManager.FriendModel;
        e.ClearApplyFriendList(), e.ClearApproveFriendList(), e.ClearRefuseFriendList()
    }
    OnBeforeDestroy() {
        this.GetInputText(0)
            .OnTextChange.Unbind(), ModelManager_1.ModelManager.FriendModel.ResetShowingView()
    }
    u8t() {
        0 < this.s9t.length && this.n9t.RefreshByData(this.s9t), this.d9t(), this.tPa(), this.Nah(), this.AA0(),
            this.Iwn()
    }
    d9t() {
        this.GetInputText(0)
            .SetText(""), this.h9t(), this.GetItem(5)
            .SetUIActive(this.s9t.length <= 0), this.GetLoopScrollViewComponent(4)
            .RootUIComp.SetUIActive(0 < this.s9t.length)
    }
}
exports.FriendSearchView = FriendSearchView;
//# sourceMappingURL=FriendSearchView.js.map
