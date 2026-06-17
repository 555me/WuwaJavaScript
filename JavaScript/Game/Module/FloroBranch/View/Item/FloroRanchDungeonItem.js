"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDungeonItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FloroRanchSubDungeonItem_1 = require("./FloroRanchSubDungeonItem");
class FloroRanchDungeonItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.oPu = void 0, this.TDe = void 0, this.OnToggleCallBack =
            void 0, this.PWa = e => {
                var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
                t && t.Id === e && this.GetItem(9)
                    ?.SetUIActive(this.Pe.HasRedDot)
            }, this.kqe = () => {
                this.OnToggleCallBack && this.OnToggleCallBack(this.Pe, this.Pe.GetLatestSubDungeonData())
            }, this.nPu = () => {
                return new FloroRanchSubDungeonItem_1.FloroRanchSubDungeonItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIExtendToggleSpriteTransition]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.oPu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.nPu)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    Refresh(e, t, i) {
        this.sbi(e)
    }
    sbi(s) {
        this.Pe = s, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.GetDungeonName());
        var e = s.GetSubDungeonData();
        this.oPu.RefreshByData(e), this.Pe.IsUnLock || this.kot(), this.GetText(4)
            ?.SetUIActive(!s.IsUnLock), this.GetHorizontalLayout(2)
            ?.RootUIComp.SetUIActive(s.IsUnLock), this.GetSprite(7)
            ?.SetUIActive(!s.IsUnLock && !s.IsDifficulty), this.GetSprite(8)
            ?.SetUIActive(!s.IsUnLock && s.IsDifficulty), this.GetSprite(5)
            ?.SetUIActive(s.IsDifficulty);
        const r = this.GetSprite(6);
        this.SetSpriteByPath(s.RomeNumIcon, r, !1, void 0, () => {
                var e, t, i = this.GetUiExtendToggleSpriteTransition(10);
                s.IsDifficulty && (e = UE.Color.FromHex("C8564BFF"), (t = i.TransitionState)
                    .UnCheckedHoverState.Color = e, t.UnCheckedPressedState.Color = e, t
                    .UnCheckedUnHoverState.Color = e), i.SetAllStateSprite(r.GetSprite())
            }), r?.SetUIActive(s.IsUnLock), this.GetItem(9)
            ?.SetUIActive(s.HasRedDot)
    }
    hmd() {
        this.Pe.IsUnLock && this.sbi(this.Pe)
    }
    kot() {
        this.xHe(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.hmd()
        }, 1e3)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnBeforeDestroy() {
        this.xHe()
    }
    SetToggleCallBack(e) {
        this.OnToggleCallBack = e
    }
    GetKey(e, t) {
        return e.Id
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
}
exports.FloroRanchDungeonItem = FloroRanchDungeonItem;
//# sourceMappingURL=FloroRanchDungeonItem.js.map
