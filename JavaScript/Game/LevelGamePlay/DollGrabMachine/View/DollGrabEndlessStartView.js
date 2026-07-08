"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabEndlessStartItem = exports.DollGrabEndlessStartView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabEndlessStartView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Sui = void 0;
        this.Edv = void 0;
        this.Idv = void 0;
        this.Tdv = () => new DollGrabEndlessStartItem;
        this.QJu = () =>
        {
            ControllerHolder_1.ControllerHolder.DollGrabMachineController.OnClickStart();
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.QJu]]
    }
    OnStart()
    {
        this.Sui = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.Tdv);
        this.Edv = this.GetText(3);
        this.Idv = this.GetItem(4)
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        var e = [];
        t = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
        s = t?.IsFinalReward ?? !1;
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.Edv, "KClaw_Total_Score_Challnege", t?.TargetAccumulatedScore ?? "0", t?.CurrentAccumulatedScore ?? "0"), !s && t)
        {
            this.Idv?.SetUIActive(!0);
            var i = new Map;
            s = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(t?.DropId);
            if (s && 0 < s.size)
            {
                for (var [r, o] of s) i.has(r) ? i.set(r, i.get(r) + o) : i.set(r, o);
                for (var [a, l] of i) e.push(
                {
                    ItemId: a,
                    Count: l
                });
                await this.Sui?.RefreshByDataAsync(e)
            }
        }
        else this.Idv?.SetUIActive(!1)
    }
}
exports.DollGrabEndlessStartView = DollGrabEndlessStartView;
class DollGrabEndlessStartItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText]]
    }
    Refresh(e)
    {
        this.RefreshAsync(e)
    }
    async RefreshAsync(e)
    {
        this.GetText(1)?.SetText("x" + e.Count), await this.SetItemIconAsync(this.GetTexture(0), e.ItemId)
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, t)
    {
        return this.GridIndex
    }
}
exports.DollGrabEndlessStartItem = DollGrabEndlessStartItem;
//# sourceMappingURL=DollGrabEndlessStartView.js.map
