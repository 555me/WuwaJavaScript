"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackSkillItem = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine");
class QuickHackSkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$pt = void 0, this.i6i = void 0, this.vq = !0, this.q$C = ResourceSystem_1.ResourceSystem.InvalidId, this.G$C = ResourceSystem_1.ResourceSystem.InvalidId, this.t$C = e => {
            this.$8d(e.IsSuccess)
        }, this.eTt = () => {
            this.i6i && QuickHackController_1.QuickHackController.SelectSkill(this.i6i)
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
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), e.bLockStateOnSelect = !0
    }
    PlayUseSkillSequence() {
        this.$pt && (this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely("PitchOn"))
    }
    PlayDisableSequence() {
        this.$pt && (this.$pt.StopPrevSequence(!1, !0), this.$pt.PlaySequencePurely("Refused"))
    }
    Refresh(e, i, t) {
        t = t < QuickHackDefine_1.quickHackSkillItemOffsets.length ? QuickHackDefine_1.quickHackSkillItemOffsets[t] : 0, this.GetExtendToggle(0).RootUIComp.SetAnchorOffsetX(t), this.i6i?.UnRegisterOnCheckSkillCanUse(this.t$C), this.$8d(e.GetSkillCanUseInfo().IsSuccess), e.RegisterOnCheckSkillCanUse(this.t$C), t = (this.i6i = e).GetConfig();
        this.GetText(4).SetText(t.RamCost.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.SkillName), this.GetExtendToggle(0).SetToggleState(i ? 1 : 0)
    }
    OnBeforeDestroy() {
        this.O$C(), this.i6i?.UnRegisterOnCheckSkillCanUse(this.t$C), this.i6i = void 0
    }
    $8d(a) {
        var u = this.GetText(7),
            n = a ? QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_STATE_TEXT : QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_STATE_TEXT;
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(u, n), this.vq !== a) {
            this.vq = a;
            let e = !1,
                i = void 0,
                t = void 0,
                s = void 0,
                c = void 0,
                r = void 0,
                h = void 0;
            h = a ? (i = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_BG, t = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_HOLD_BG, s = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_ICON_BG, c = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_RAM_ICON, r = QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_TAG_BG, QuickHackDefine_1.QUICK_HACK_SKILL_ENABLE_CLICK_COLOR) : (e = !0, i = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_BG, t = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_HOLD_BG, s = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_ICON_BG, c = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_RAM_ICON, r = QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_TAG_BG, QuickHackDefine_1.QUICK_HACK_SKILL_DISABLE_CLICK_COLOR), this.O$C(), this.q$C = ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i), UE.LGUISpriteData_BaseObject, e => {
                var i;
                this.q$C = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() && (i = this.GetUiExtendToggleSpriteTransition(8))?.IsValid() && i.SetStateSprite(0, e)
            }, 100, this.MemoryTag), this.G$C = ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), UE.LGUISpriteData_BaseObject, e => {
                var i;
                this.G$C = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() && (i = this.GetUiExtendToggleSpriteTransition(8))?.IsValid() && (i.SetStateSprite(1, e), i.SetStateSprite(2, e), i.SetStateSprite(3, e), i.SetStateSprite(4, e), i.SetStateSprite(5, e))
            }, 100, this.MemoryTag), this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s), this.GetSprite(1), !1), this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(c), this.GetSprite(3), !1), this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r), this.GetSprite(6), !1);
            var n = this.GetText(4),
                o = this.GetText(5);
            n.SetChangeColor(e, n.changeColor), o.SetChangeColor(e, o.changeColor), u.SetChangeColor(e, u.changeColor), this.GetItem(10).SetColor(UE.Color.FromHex(h)), this.GetTexture(9).SetUIActive(!a)
        }
    }
    OnSelected() {
        this.GetExtendToggle(0).SetToggleState(1)
    }
    OnDeselected() {
        this.GetExtendToggle(0).SetToggleState(0)
    }
    O$C() {
        this.q$C !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.q$C), this.q$C = ResourceSystem_1.ResourceSystem.InvalidId), this.G$C !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.G$C), this.G$C = ResourceSystem_1.ResourceSystem.InvalidId)
    }
}
exports.QuickHackSkillItem = QuickHackSkillItem;
//# sourceMappingURL=QuickHackSkillItem.js.map