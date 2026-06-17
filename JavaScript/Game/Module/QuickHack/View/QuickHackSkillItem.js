"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackSkillItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine");
class QuickHackSkillItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.i6i = void 0, this.vq = !0, this.q$C = ResourceSystem_1
            .ResourceSystem.InvalidId, this.G$C = ResourceSystem_1.ResourceSystem.InvalidId, this.vL0 = "", this
            .t$C = e => {
                this.$8d(e.IsSuccess)
            }, this.oFe = e => {
                this.eht(1 === e), 1 === e && this.i6i && QuickHackController_1.QuickHackController.SelectSkill(
                    this.i6i)
            }, this.vjm = () => {
                StringUtils_1.StringUtils.IsBlank(this.vL0) || AudioSystem_1.AudioSystem.PostEvent(this.vL0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UIExtendToggleSpriteTransition],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), e.bLockStateOnSelect = !0, e
            .OnStateChange.Add(this.oFe), e.OnPointDownCallBack.Bind(this.vjm)
    }
    InitSelectSkillAudioPath(e) {
        this.vL0 = e
    }
    PlayUseSkillSequence() {
        this.$pt && (this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely("PitchOn"))
    }
    PlayDisableSequence() {
        this.$pt && (this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely("Refused"))
    }
    Refresh(e, i, t) {
        t = t < QuickHackDefine_1.quickHackSkillItemOffsets.length ? QuickHackDefine_1
            .quickHackSkillItemOffsets[t] : 0, this.GetExtendToggle(0)
            .RootUIComp.SetAnchorOffsetX(t), this.i6i?.UnRegisterOnCheckSkillCanUse(this.t$C), this.$8d(e
                .GetSkillCanUseInfo()
                .IsSuccess), e.RegisterOnCheckSkillCanUse(this.t$C), t = (this.i6i = e)
            .GetConfig(), this.GetText(4)
            .SetText(t.RamCost.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.SkillName),
            this.SetTextureByPath(t.Icon, this.GetTexture(2)), e = this.GetExtendToggle(0);
        e.SetToggleState(i ? 1 : 0), this.eht(i), i && ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.SetNavigationFocusForView(e.RootUIComp, !0)
    }
    OnBeforeDestroy() {
        var e = this.GetExtendToggle(0);
        e.OnStateChange.Remove(this.oFe), e.OnPointDownCallBack.Unbind(), this.O$C(), this.i6i
            ?.UnRegisterOnCheckSkillCanUse(this.t$C), this.i6i = void 0
    }
    $8d(c) {
        var o = this.GetText(7),
            n = c ? QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_STATE_TEXT : QuickHackDefine_1
            .QUICK_HACK_SKILL_DISABLE_STATE_TEXT;
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(o, n), this.vq !== c) {
            this.vq = c;
            let e = !1,
                i = void 0,
                t = void 0,
                s = void 0,
                r = void 0,
                h = void 0,
                a = void 0;
            a = c ? (i = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_BG, t = QuickHackDefine_1
                    .QUICK_HACK_SKILL_ENABLE_HOLD_BG, s = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_ICON_BG, r =
                    QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_RAM_ICON, h = QuickHackDefine_1
                    .QUICK_HACK_SKILL_ENABLE_TAG_BG, QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_CLICK_COLOR) : (
                    e = !0, i = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_BG, t = QuickHackDefine_1
                    .QUICK_HACK_SKILL_DISABLE_HOLD_BG, s = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_ICON_BG,
                    r = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_RAM_ICON, h = QuickHackDefine_1
                    .QUICK_HACK_SKILL_DISABLE_TAG_BG, QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_CLICK_COLOR),
                this.O$C(), this.q$C = ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager
                    .UiResourceConfig.GetResourcePath(i), UE.LGUISpriteData_BaseObject, e => {
                        var i;
                        this.q$C = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() && (i = this
                                .GetUiExtendToggleSpriteTransition(8))
                            ?.IsValid() && i.SetStateSprite(0, e)
                    }, 100, this.MemoryTag), this.G$C = ResourceSystem_1.ResourceSystem.LoadAsync(
                    ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), UE
                    .LGUISpriteData_BaseObject, e => {
                        var i;
                        this.G$C = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() && (i = this
                                .GetUiExtendToggleSpriteTransition(8))
                            ?.IsValid() && (i.SetStateSprite(1, e), i.SetStateSprite(2, e), i.SetStateSprite(3,
                                e), i.SetStateSprite(4, e), i.SetStateSprite(5, e))
                    }, 100, this.MemoryTag), this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath(s), this.GetSprite(1), !1), this.SetSpriteByPath(ConfigManager_1
                    .ConfigManager.UiResourceConfig.GetResourcePath(r), this.GetSprite(3), !1), this
                .SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(h), this
                    .GetSprite(6), !1);
            var n = this.GetText(4),
                u = this.GetText(5),
                _ = this.GetTexture(2);
            n.SetChangeColor(e, n.changeColor), u.SetChangeColor(e, u.changeColor), o.SetChangeColor(e, o
                    .changeColor), _.SetChangeColor(e, _.changeColor), this.GetItem(10)
                .SetColor(UE.Color.FromHex(a)), this.GetTexture(9)
                .SetUIActive(!c)
        }
    }
    OnSelected() {
        var e = this.GetExtendToggle(0);
        e.SetToggleState(1), ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .SetNavigationFocusForView(e.RootUIComp, !0), this.eht(!0)
    }
    OnDeselected() {
        this.GetExtendToggle(0)
            .SetToggleState(0), this.eht(!1)
    }
    O$C() {
        this.q$C !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.q$C), this.q$C = ResourceSystem_1.ResourceSystem.InvalidId), this.G$C !==
            ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                .G$C), this.G$C = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    eht(e) {
        var i = this.GetItem(11),
            t = ModelManager_1.ModelManager.QuickHackModel.CurrentSkillList?.length ?? 0;
        i.SetUIActive(1 < t && e)
    }
}
exports.QuickHackSkillItem = QuickHackSkillItem;
//# sourceMappingURL=QuickHackSkillItem.js.map
