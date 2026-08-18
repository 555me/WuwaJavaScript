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
        this.WDv = void 0;
        this.PBv = void 0;
        this.KDv = void 0;
        this.ABv = void 0;
        this.R9v = -1;
        this.L9v = -1;
        this.XDv = !1;
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.YDv = t =>
        {
            this.zDv(t; this.w9v())
        };
        this.UBv = t =>
        {
            this.zDv(this.b9v(), t);
            this.JDv(0 < t)
        };
        this.ZDv = () => new GroundSwordStackItem_1.GroundSwordStackItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.ABv = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.ABv.CreateThenShowByActorAsync(this.GetButton(0).GetOwner())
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
        this.KDv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.ZDv; this.GetItem(2).GetOwner());
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    OnBeforeDestroy()
    {
        this.exv();
        this.DBv(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu);
        this.ABv?.Destroy();
        this.ABv = void 0;
        this.Wst = void 0;
        this.KDv = void 0
    }
    Hwc()
    {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        this.Wst !== t && (this.exv(); this.DBv(); this.Wst = t; this.ixv(); this.BBv());
        this.zDv(this.b9v(); this.w9v(), !0);
        this.JDv(0 < this.w9v(), !0)
    }
    ixv()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.WDv = t.ListenForTagAnyCountChanged(SWORD_UNLOCK_STACK_TAG_ID; this.YDv))
    }
    exv()
    {
        this.WDv?.EndTask();
        this.WDv = void 0
    }
    BBv()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.PBv = t.ListenForTagAnyCountChanged(SWORD_LOCKED_TARGET_COUNT_TAG_ID; this.UBv))
    }
    DBv()
    {
        this.PBv?.EndTask();
        this.PBv = void 0
    }
    b9v()
    {
        return this.Wst?.GameplayTagComponent?.GetTagCount(SWORD_UNLOCK_STACK_TAG_ID) ?? 0
    }
    w9v()
    {
        return this.Wst?.GameplayTagComponent?.GetTagCount(SWORD_LOCKED_TARGET_COUNT_TAG_ID) ?? 0
    }
    zDv(t, e; i = !1)
    {
        var s = Math.max(0, Math.min(SWORD_STACK_ICON_COUNT, t));
        r = Math.max(0, Math.min(s, e));
        if (this.R9v !== s || this.L9v !== r || i)
        {
            this.R9v = s;
            this.L9v = r;
            var o = [];
            for (let t = 0; t < SWORD_STACK_ICON_COUNT; t++) t < r ? o.push(0) : t < s ? o.push(1) : o.push(2);
            this.KDv?.RefreshByData(o)
        }
    }
    JDv(t; e = !1)
    {
        this.XDv === t && !e || (this.XDv = t; this.ABv?.SetInteractive(t))
    }
}
exports.SwordControlGroundView = SwordControlGroundView;
//# sourceMappingURL=SwordControlGroundView.js.map
