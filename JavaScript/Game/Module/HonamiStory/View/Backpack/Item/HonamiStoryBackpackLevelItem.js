"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryBackpackLevelItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringBuilder_1 = require("../../../../../../Core/Utils/StringBuilder"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RoleLevelUpSuccessController_1 = require("../../../../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryController_1 = require("../../../HonamiStoryController"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    ADD_FRAME = 9,
    DOWN_FRAME = 6;
class HonamiStoryLevelPowerItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ]
    }
    RefreshPowerVisible(e) {
        this.GetItem(4)
            ?.SetUIActive(e)
    }
}
class HonamiStoryBackpackLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.H61 = e, this.d0m = !1, this.Xpm = !1, this.Ypm = 0, this.zpm = 0, this.Jpm = 0, this
            .Zpm = !1, this.SPe = void 0, this.evm = void 0, this.wY = 0, this.g9m = void 0, this._em = () => {
                if (!this.H61) {
                    var t = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                        .LifeSupportLevel;
                    if (t < ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                        .GetLifeSupportMaxLevel()) {
                        var i = t + 1,
                            t = t + 1,
                            r = i + 1,
                            s = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
                        if (s) {
                            var o = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(s
                                    .OutCoinItemId),
                                a = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(i)
                                .ConsumeItems.get(s.OutCoinItemId),
                                i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(i)
                                .SteadyValue,
                                r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(r)
                                .SteadyValue,
                                s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(s
                                    .OutCoinItemId);
                            let e = "";
                            s && s.IconSmall && (e = s.IconSmall);
                            var s = new StringBuilder_1.StringBuilder,
                                a = (s.Append("<texture="), s.Append(e), s.Append("/>"), a || 0),
                                n = new ConfirmBoxDefine_1.ConfirmBoxDataNew(391);
                            n.SetTextArgs(a.toString(), s.ToString(), t.toString(), i.toString(), r.toString()),
                                n.FunctionMap.set(2, () => {
                                    this.Xmm()
                                }), o < a && (n.SetTipsBgRed = !0, n.SetTableTextArgNew(
                                    "Text_NotEnoughItem_Text"), n.InteractionMap.set(1, !1)), ControllerHolder_1
                                .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(n)
                        }
                    }
                }
            }, this.Xmm = () => {
                HonamiStoryController_1.HonamiStoryController.RequestHonamiStoryLifeSupportUp()
                    .then(() => {
                        this.RefreshLifeSupport()
                    })
            }, this.Ymm = () => {
                this.CheckCanUpgrade();
                var e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                    .LifeSupportLevel,
                    t = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                    .GetLifeSupportMaxLevel(),
                    i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(e)
                    .SteadyValue,
                    r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(e + 1)
                    .SteadyValue,
                    s = [],
                    i = {
                        Name: "HonamiStory_Tech_TalentTreeTips",
                        ShowArrow: !0,
                        PreText: i.toString(),
                        CurText: r.toString()
                    },
                    r = (s.push(i), {
                        LevelInfo: {
                            PreUpgradeLv: e - 1,
                            UpgradeLv: e,
                            FormatStringId: "Text_LevelShow_Text",
                            IsMaxLevel: e === t
                        },
                        WiderScrollView: !0,
                        AttributeInfo: s
                    });
                RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(r)
            }, this.tvm = () => {
                this.wY++;
                var e = this.Zpm ? ADD_FRAME : DOWN_FRAME;
                this.zpm = this.Zpm ? Math.ceil(this.Ypm + (this.Jpm - this.Ypm) * this.wY / e) : Math.floor(
                        this.Ypm - (this.Ypm - this.Jpm) * this.wY / e), this.Zpm ? this.zpm = Math.min(this
                        .Jpm, this.zpm) : this.zpm = Math.max(this.Jpm, this.zpm), this.GetText(0)
                    ?.SetText("" + this.zpm), this.wY < e ? this.evm = TimerSystem_1.TimerSystem.Next(this
                    .tvm) : this.evm = void 0
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UINiagara],
            [8, UE.UISprite],
            [9, UE.UITexture],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this._em]
        ]
    }
    async OnBeforeStartAsync() {
        this.g9m = new HonamiStoryLevelPowerItem, await this.g9m.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner())
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.d0m = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1)
            ?.GetPreGuideQuestFinishState() ?? !1, this.g9m?.RefreshPowerVisible(this.d0m), this
            .RefreshLifeSupport(), this.RefreshPowerLevel(!1, !1, 0, 0), this.CheckCanUpgrade(), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryLifeSupportLevelUp, this.Ymm)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryLifeSupportLevelUp, this.Ymm)
    }
    RefreshLifeSupport() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .GetLifeSupportMaxLevel(),
            t = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .LifeSupportLevel,
            i = ModelManager_1.ModelManager.FunctionModel.IsOpen(10122),
            i = !this.H61 && t < e && i,
            r = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            i = (this.GetButton(3)
                ?.RootUIComp.SetUIActive(i), i ? "T_BackpackUpdateBgB" : "T_BackpackUpdateBg"),
            i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(i) ?? "",
            i = (this.SetTextureByPath(i, this.GetTexture(9)), ModelManager_1.ModelManager.FunctionModel.IsOpen(
                10105)),
            s = (this.GetText(1)
                ?.SetUIActive(i && t !== e), this.GetSprite(8)
                ?.SetUIActive(i && t === e), i ? "HonamiStory_TableValue_1" : "HonamiStory_TableValue_0"),
            t = (this.GetText(11)
                ?.ShowTextNew(s), i && t !== e && this.GetText(1)
                ?.SetText("" + t), r ? (s = ControllerHolder_1.ControllerHolder.FormationAttributeController
                    .GetValue(13), i = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(
                        13), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                        "HonamiStory_LifeSupport_Value", s, i), this.GetSprite(4)
                    ?.SetFillAmount(s / i)) : (e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                    .GetCurMaxValue(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                        "HonamiStory_LifeSupport_Value", e, e), this.GetSprite(4)
                    ?.SetFillAmount(e / e)), ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                .GetLifeSupportIcon());
        this.SetSpriteByPath(t, this.GetSprite(6), !1)
    }
    RefreshPowerLevel(e, t, i, r) {
        this.d0m && (e ? (this.wY = 0, this.Zpm = t, this.Jpm = r, this.evm ? (this.evm.Valid() && TimerSystem_1
                    .TimerSystem.Remove(this.evm), this.Ypm = this.zpm) : this.Ypm = i, this.evm =
                TimerSystem_1.TimerSystem.Next(this.tvm), t ? (this.SPe?.PlayOrReplaySequenceByName("Up"),
                    this.SPe?.IsPlayingSequence("Down") && this.SPe?.StopSequenceByKey("Down")) : (this.SPe
                    ?.PlayOrReplaySequenceByName("Down"), this.SPe?.IsPlayingSequence("Up") && this.SPe
                    ?.StopSequenceByKey("Up"))) : 0 !== r ? this.GetText(0)
            ?.SetText("" + r) : (e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                .PowerLevel, this.GetText(0)
                ?.SetText("" + e)))
    }
    SetIsEnable(e) {
        this.RootItem?.SetAlpha(e ? 1 : .4), this.GetButton(3)
            ?.SetSelfInteractive(e)
    }
    CheckCanUpgrade() {
        var e, t, i = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        i && ModelManager_1.ModelManager.FunctionModel.IsOpen(10122) && (t = ModelManager_1.ModelManager
            .HonamiStoryModel.GetPlayerData()
            .LifeSupportLevel, e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .GetLifeSupportMaxLevel(), this.H61 || e <= t ? this.GetUiNiagara(7)
            ?.SetUIActive(!1) : (e = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
                .GetCurLevelId(t), (t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetLifeSupport(e)
                    .ConsumeItems.get(i.OutCoinItemId) <= ModelManager_1.ModelManager.HonamiStoryModel
                    .GetCurrencyCount()) !== this.Xpm && ((this.Xpm = t) ? this.SPe
                    ?.PlayLevelSequenceByName("Tips_Circle") : this.GetUiNiagara(7)
                    ?.SetUIActive(!1))))
    }
}
exports.HonamiStoryBackpackLevelItem = HonamiStoryBackpackLevelItem;
//# sourceMappingURL=HonamiStoryBackpackLevelItem.js.map
