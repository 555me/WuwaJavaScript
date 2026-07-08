"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMapMainTabItem = void 0;
const UE = require("ue");
FunctionConditionByFunctionId_1 = require("../../../../../Core/Define/ConfigQuery/FunctionConditionByFunctionId");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConditionGroupData_1 = require("../../../Activity/ConditionGroupData");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffMapMainTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.SelectCallBack = void 0;
        this.jbe = i =>
        {
            0 !== i && (this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1); this.Pe) && this.SelectCallBack?.(this.Pe)
        };
        this.yMa = () =>
        {
            this.OpenConditionView()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIExtendToggleSpriteTransition]];
        this.BtnBindInfo = [[0;
this.jbe]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).SetToggleStateForce(0, !1);
        this.GetExtendToggle(0).bLockStateOnSelect = !0;
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.yMa)
    }
    Refresh(i, t, e)
    {
        this.Pe = i, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), i.TabTxt);
        this.SetExtendToggleSpriteTransitionByStateList(i.TabIcon; this.GetUiExtendToggleSpriteTransition(2), [3, 4, 5, 0, 1, 2]), i.IsLock && this.GetExtendToggle(0).SetToggleStateForce(2, !1)
    }
    OnSelected(i)
    {
        this.GetExtendToggle(0).SetToggleStateForce(1, i)
    }
    OnDeselected(i)
    {
        this.GetExtendToggle(0).SetToggleStateForce(0, i)
    }
    GetKey(i, t)
    {
        return i.TabType
    }
    OpenConditionView()
    {
        var i = FunctionConditionByFunctionId_1.configFunctionConditionByFunctionId.GetConfig(this.Pe.FunctionType);
        if (i)
        {
            var t = [];
            e = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(i.OpenConditionId);
            if (e)
            {
                for (const s of e)
                {
                    var n;
                    r = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(s);
                    if (r)
                    {
                        let i = -1;
                        if (!StringUtils_1.StringUtils.IsEmpty(r.Description))
                        {
                            r.AccessId && (n = ConfigManager_1.ConfigManager.GetWayConfig?.GetConfigById(r.AccessId); i = n?.SkipName ?? -1);
                            const o = {
                                ConditionId: s,
                                ConditionTextId: r.Description,
                                IsFinished: !1,
                                AccessId: r.AccessId,
                                AccessType: i
                            };
                            t.push(o)
                        }
                    }
                }
                const o = new ConditionGroupData_1.ConditionGroupData(i.OpenConditionId, t);
                UiManager_1.UiManager.OpenView("CommonConditionView", o)
            }
        }
    }
}
exports.SheriffMapMainTabItem = SheriffMapMainTabItem;
//# sourceMappingURL=SheriffMapMainTabItem.js.map
