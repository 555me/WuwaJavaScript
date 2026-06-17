"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FirstPersonTurretView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    BattleSkillItem_1 = require("../../BattleUi/Views/BattleSkillItem");
class FirstPersonTurretSkillItem extends BattleSkillItem_1.BattleSkillItem {
    constructor() {
        super(...arguments), this.CSo = void 0
    }
    Initialize(t) {
        var e = "number" == typeof t ? {
            InputIndex: t
        } : t;
        this.CSo = "number" == typeof t ? void 0 : t.ButtonType, super.Initialize(e.InputIndex)
    }
    GetTurretButtonType() {
        return this.CSo
    }
}
class FirstPersonTurretView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.OnExitClicked = void 0, this.jet = void 0, this
            .det = [], this.Sa0 = new Map, this.Ma0 = () => {
                this.OnExitClicked?.()
            }, this.uZe = () => {
                this.Cet()
            }, this.gZe = (t, e) => {
                this.Ea0(t, t => {
                    t.GetSkillButtonData() && t.RefreshEnable()
                })
            }, this.pZe = t => {
                this.Ea0(t, t => {
                    t.GetSkillButtonData() && (t.RefreshVisible(), t.RefreshKey())
                })
            }, this.vZe = t => {
                this.Ea0(t, t => {
                    t.GetSkillButtonData() && t.RefreshDynamicEffect()
                })
            }, this.b6g = (t, e = -1, i = 0) => {
                this.Ea0(t, t => {
                    t.GetSkillButtonData() && t.RefreshCustomHdData(e, i)
                })
            }, this.EZe = t => {
                this.Ia0(t)
            }, this.yZe = t => {
                this.Ea0(t, t => {
                    t.RefreshAttribute(!0)
                })
            }, this.IZe = t => {
                this.Ea0(t, t => {
                    t.RefreshSkillIcon(), t.RefreshSkillName()
                })
            }, this.TZe = t => {
                this.Ea0(t, t => {
                    t.RefreshSkillCoolDown()
                })
            }, this.lvl = t => {
                this.Ea0(t, t => {
                    t.RefreshSkillButtonLongPress(), t.RefreshConfigLongPress()
                })
            }, this.$Xd = t => {
                this.Ea0(t, t => {
                    t.RefreshExtraEffect()
                })
            }
    }
    OnRegisterComponent() {
        Info_1.Info.IsInTouch() ? this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ] : this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetItem((Info_1.Info.IsInTouch(), 0))
            ?.SetUIActive(!1), this.jet = this.GetButton(Info_1.Info.IsInTouch() ? 6 : 5), this.jet
            ?.OnClickCallBack.Bind(this.Ma0), await this.Ta0()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this.gZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh, this.pZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh, this.vZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCustomRefresh, this.b6g),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh, this.EZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh, this.yZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, this.IZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh, this.lvl),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh, this.$Xd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this.gZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh, this.pZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh, this
                .vZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCustomRefresh,
                this.b6g), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnSkillButtonSkillIdRefresh, this.EZe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnSkillButtonAttributeRefresh, this.yZe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, this.IZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh, this.lvl), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh, this.$Xd)
    }
    OnAfterShow() {
        this.Cet();
        for (const t of this.det) t.RefreshEnable(!0), t.RefreshSkillCoolDownOnShow()
    }
    OnTick(t) {
        for (const e of this.det) e.Tick(t)
    }
    OnBeforeDestroy() {
        this.det.length = 0, this.Sa0.clear()
    }
    async Ta0() {
        Info_1.Info.IsInTouch() ? await Promise.all([this.Ra0(this.GetButton(2), {
            InputIndex: 0,
            ButtonType: 4
        }), this.Ra0(this.GetButton(3), {
            InputIndex: 1,
            ButtonType: 4
        }), this.Ra0(this.GetButton(4), {
            InputIndex: 2,
            ButtonType: 6
        }), this.Ra0(this.GetButton(5), {
            InputIndex: 3,
            ButtonType: 8
        })]) : await Promise.all([this.Ra0(this.GetButton(2), {
            InputIndex: 0,
            ButtonType: 4
        }), this.Ra0(this.GetButton(3), {
            InputIndex: 1,
            ButtonType: 6
        }), this.Ra0(this.GetButton(4), {
            InputIndex: 2,
            ButtonType: 8
        })])
    }
    async Ra0(t, e) {
        var i, t = t?.GetOwner();
        t && (i = new FirstPersonTurretSkillItem, this.AddChild(i), await i.NewByRootActorAsync(t, e), this.det
            .push(i), void 0 !== (t = i.GetTurretButtonType())) && ((e = this.Sa0.get(t)) ? e.push(i) : this
            .Sa0.set(t, [i]))
    }
    Cet() {
        this.Ia0(4), this.Ia0(6), this.Ia0(8)
    }
    Ia0(i) {
        this.Ea0(i, t => {
            var e = ModelManager_1.ModelManager.SkillButtonUiModel?.GetSkillButtonDataByButton(i);
            e && e.GetSkillId() ? t.Refresh(e) : t.Deactivate()
        })
    }
    Ea0(t, e) {
        t = this.Sa0.get(t);
        if (t)
            for (const i of t) e(i)
    }
}
exports.FirstPersonTurretView = FirstPersonTurretView;
//# sourceMappingURL=FirstPersonTurretView.js.map
