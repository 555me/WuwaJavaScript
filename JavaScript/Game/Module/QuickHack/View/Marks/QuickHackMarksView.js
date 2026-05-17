"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackMarksView = void 0;
const Queue_1 = require("../../../../../Core/Container/Queue"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BattleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleChildView"),
    HudUnitUtils_1 = require("../../../HudUnit/Utils/HudUnitUtils"),
    QuickHackDefine_1 = require("../../QuickHackDefine"),
    QuickHackMarksItem_1 = require("./QuickHackMarksItem"),
    SHOW_MAX_SIZE_PER_UPDATE = 3;
class QuickHackMarksView extends BattleChildView_1.BattleChildView {
    constructor() {
        super(...arguments), this.ijp = void 0, this.h3p = void 0, this.cz = void 0, this._3p = void 0, this.u3p = e => {
            this.rjp(e)
        }, this.n3p = e => {
            var t;
            this.h3p && (t = this.h3p.get(e)) && (this.h3p.delete(e), t.Destroy())
        }
    }
    Initialize(e) {
        super.Initialize(e);
        e = ModelManager_1.ModelManager.QuickHackModel.MarkManager;
        if (e) {
            e.UpdateMarks();
            for (const t of e.GetMarks()) this.rjp(t)
        }
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackStartMark, this.u3p)
    }
    Reset() {
        super.Reset(), this.h3p?.clear(), this.h3p = void 0, this.ijp?.Clear(), this.ijp = void 0, this.cz = void 0, this._3p = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackStartMark, this.u3p)
    }
    OnShowBattleChildViewPanel() {
        ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks()
    }
    Update() {
        this.ojp(), this.njp()
    }
    ojp() {
        if (this.ijp && !(this.ijp.Size <= 0))
            for (let e = 0; e < SHOW_MAX_SIZE_PER_UPDATE; e++) {
                var t = this.ijp.Pop();
                if (t && this.c3p(t), this.ijp.Size <= 0) break
            }
    }
    njp() {
        if (this.h3p && !(this.h3p.size <= 0)) {
            ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks(), this.cz || (this.cz = Vector_1.Vector.Create()), this._3p || (this._3p = Vector2D_1.Vector2D.Create());
            var e, t, i = FNameUtil_1.FNameUtil.GetDynamicFName("MarkCase"),
                s = [];
            for ([e, t] of this.h3p)
                if (e?.Valid) {
                    var r = e.Entity.GetComponent(1)?.Owner;
                    if (r) {
                        let e = !1;
                        r instanceof TsBaseCharacter_1.default && (a = r.Mesh) && (this.cz.FromUeVector(a.DoesSocketExist(i) ? a.D_GetSocketLocation(i) : a.D_K2_GetComponentLocation()), e = !0), e || this.cz.FromUeVector(r.D_K2_GetActorLocation());
                        var a = t.GetWorldLocationOffset(),
                            r = (a && this.cz.AdditionEqual(a), HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(this.cz.ToUeVector(), this._3p));
                        r ? (t.SetActive(!0), t.GetRootItem().SetAnchorOffset(this._3p.ToUeVector2D())) : t.SetActive(!1)
                    } else t.Destroy(), s.push(e)
                } else t.Destroy(), s.push(e)
        }
    }
    rjp(e) {
        this.ijp || (this.ijp = new Queue_1.Queue), this.ijp.Push(e)
    }
    async c3p(e) {
        var t, i = e.GetOwner();
        i?.Valid && (t = await this.m3p(i), this.h3p || (this.h3p = new Map), this.h3p.set(i, t), t.RegisterMarkOwner(i, this.n3p), await t.StartMarkAsync(e))
    }
    async m3p(e) {
        e = this.h3p?.get(e);
        return e || await (e = new QuickHackMarksItem_1.QuickHackMarksItem).CreateByResourceIdAsync(QuickHackDefine_1.QUICK_HACK_MARKS_ITEM, this.RootItem), e
    }
}
exports.QuickHackMarksView = QuickHackMarksView;
//# sourceMappingURL=QuickHackMarksView.js.map