"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlGroundView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
GroundSwordStackItem_1 = require("./GroundSwordStackItem");
SwordControlGroundAttackButton_1 = require("./SwordControlGroundAttackButton");
SWORD_STACK_ICON_COUNT = 5;
SWORD_UNLOCK_STACK_TAG_ID = -1643110497;
SWORD_LOCKED_TARGET_COUNT_TAG_ID = -541011597;
HIDE_BATTLE_UI_CHILDERN_LIST = [7, 8, 9, 10, 11];
class SwordControlGroundView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Wst = void 0;
        this.BVv = void 0;
        this.T6v = void 0;
        this.kVv = void 0;
        this.R6v = void 0;
        this.way = -1;
        this.Lay = -1;
        this.qVv = !1;
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.OVv = t =>
        {
            this.FVv(t; this.bay())
        };
        this.w6v = t =>
        {
            this.FVv(this.Aay(), t);
            this.NVv(0 < t)
        };
        this.VVv = () => new GroundSwordStackItem_1.GroundSwordStackItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.R6v = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.R6v.CreateThenShowByActorAsync(this.GetButton(0).GetOwner())
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !1)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !0)
    }
    OnStart()
    {
        this.kVv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.VVv; this.GetItem(2).GetOwner());
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    OnBeforeDestroy()
    {
        this.HVv();
        this.L6v(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu);
        this.R6v?.Destroy();
        this.R6v = void 0;
        this.Wst = void 0;
        this.kVv = void 0
    }
    Hwc()
    {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        this.Wst !== t && (this.HVv(); this.L6v(); this.Wst = t; this.$Vv(); this.P6v());
        this.FVv(this.Aay(); this.bay(), !0);
        this.NVv(0 < this.bay(), !0)
    }
    $Vv()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.BVv = t.ListenForTagAnyCountChanged(SWORD_UNLOCK_STACK_TAG_ID; this.OVv))
    }
    HVv()
    {
        this.BVv?.EndTask();
        this.BVv = void 0
    }
    P6v()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.T6v = t.ListenForTagAnyCountChanged(SWORD_LOCKED_TARGET_COUNT_TAG_ID; this.w6v))
    }
    L6v()
    {
        this.T6v?.EndTask();
        this.T6v = void 0
    }
    Aay()
    {
        return this.Wst?.GameplayTagComponent?.GetTagCount(SWORD_UNLOCK_STACK_TAG_ID) ?? 0
    }
    bay()
    {
        return this.Wst?.GameplayTagComponent?.GetTagCount(SWORD_LOCKED_TARGET_COUNT_TAG_ID) ?? 0
    }
    FVv(t, e; i = !1)
    {
        var s = Math.max(0, Math.min(SWORD_STACK_ICON_COUNT, t));
        r = Math.max(0, Math.min(s, e));
        if (this.way !== s || this.Lay !== r || i)
        {
            this.way = s;
            this.Lay = r;
            var o = [];
            for (let t = 0; t < SWORD_STACK_ICON_COUNT; t++) t < r ? o.push(0) : t < s ? o.push(1) : o.push(2);
            this.kVv?.RefreshByData(o)
        }
    }
    NVv(t; e = !1)
    {
        this.qVv === t && !e || (this.qVv = t; this.R6v?.SetInteractive(t))
    }
}
exports.SwordControlGroundView = SwordControlGroundView;
//# sourceMappingURL=SwordControlGroundView.js.map
