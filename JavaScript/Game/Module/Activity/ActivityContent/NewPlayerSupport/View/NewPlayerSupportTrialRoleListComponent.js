"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewPlayerSupportTrialRoleListComponent = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ActivityNewPlayerSupportDefine_1 = require("../ActivityNewPlayerSupportDefine"),
    NewPlayerSupportTrialRoleListItem_1 = require("./NewPlayerSupportTrialRoleListItem");
class NewPlayerSupportTrialRoleListComponent extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.qKs = [], this.LOf = void 0, this._Nf = void 0, this.oCg = void 0, this.yil = void 0, this
            .wOf = (e, t) => {
                this.LOf && this.LOf.SetSelected(!1), e.SetSelected(!0), this.LOf = e, this._Nf && this._Nf(t),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGroupTrialRoleRedDotUpdate)
            }, this.nCg = () => !this.oCg || this.oCg(), this.yil = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.yil.GetTrialRoleList() ?? [];
        let t = 0;
        var i = [];
        for (const o of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
            var s = this.GetItem(o);
            if (s) {
                var r = e[t];
                if (!r) break;
                i.push(this.uyi(s, r)), t++
            }
        }
        await Promise.all(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnGroupTrialRoleRedDotUpdate)
    }
    async uyi(e, t) {
        t = new NewPlayerSupportTrialRoleListItem_1.NewPlayerSupportTrialRoleListItem(t);
        t.SetSelectCallback(this.wOf), t.SetCanSelectCallback(this.nCg), this.qKs.push(t), await t
            .CreateThenShowByResourceIdAsync(ActivityNewPlayerSupportDefine_1.TRIAL_ROLE_LIST_ITEM_RESOURCE_ID,
                e)
    }
    RefreshDefaultSelected(e = void 0) {
        var t = this.yil.CurUseTrialRoleGroupData();
        const i = e ?? t?.TrialRoleGroupId;
        e = this.yil.GetTrialRoleList() ?? [];
        let s = -1;
        (s = (s = i ? e.findIndex(e => e.TrialRoleGroupId === i) : s) < 0 ? e.findIndex(e => e.IsUnlocked()) :
            s) < 0 && (s = 0), (this.qKs?.[s])
            .SelectItem()
    }
    SetSelectRoleItemCallback(e) {
        this._Nf = e
    }
    SetCanSelectRoleItemCallback(e) {
        this.oCg = e
    }
}
exports.NewPlayerSupportTrialRoleListComponent = NewPlayerSupportTrialRoleListComponent;
//# sourceMappingURL=NewPlayerSupportTrialRoleListComponent.js.map
