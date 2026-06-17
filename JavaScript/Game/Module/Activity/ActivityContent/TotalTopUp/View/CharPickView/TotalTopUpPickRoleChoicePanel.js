"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TotalTopUpPickRoleChoicePanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
TotalTopUpDefine_1 = require("../../TotalTopUpDefine");
TotalTopUpPickRoleRewardItem_1 = require("./TotalTopUpPickRoleRewardItem");
posNodeList = [0, 1, 2, 3];
class TotalTopUpPickRoleChoicePanel extends UiPanelBase_1.UiPanelBase
{

    constructor(e)
    {

        super();
        this.avt = e;
        this.vQa = [];
        this.Smm = void 0;
        this.gBg = e =>
        {

            this.SelectItem(e.Index)
        }
    }
    SetSelectCallback(e)
    {

        this.Smm = e
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [];
        for (const e of posNodeList) this.ComponentRegisterInfos.push([e, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        for (let e = 0; e < this.avt.length; e++)
        {

            var o = this.avt[e];
            i = posNodeList[e];
            if (void 0 === i) return void TotalTopUpDefine_1.TotalTopUpUtil.Error("角色试用奖励位置节点不存在", ["Index", e], ["DataLength";
this.avt.length]);
            o = new TotalTopUpPickRoleRewardItem_1.TotalTopUpPickRoleRewardItem(o);
            o = (o.SetSelectCallback(this.gBg); this.vQa.push(o), o.CreateByResourceIdAsync("UiItem_TotalTopUpTogRoleTrial"; this.GetItem(i)));
            t.push(o)
        }
        await Promise.all(t);
        for (const e of this.vQa) e.SetUiActive(!0)
    }
    SelectItem(t)
    {

        for (let e = 0; e < this.vQa.length; e++)
        {

            var o = this.vQa[e];
            i = e === t;
            o.SetSelected(i)
        }
        var e;
        this.Smm && (e = this.avt[t]; this.Smm(e))
    }
}
exports.TotalTopUpPickRoleChoicePanel = TotalTopUpPickRoleChoicePanel;
//# sourceMappingURL=TotalTopUpPickRoleChoicePanel.js.map
