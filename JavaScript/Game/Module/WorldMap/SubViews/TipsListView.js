"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonCostTip = exports.TipsListView = void 0;
const UE = require("ue");
UiComponentsAction_1 = require("../../../Ui/Base/UiComponentsAction");
GenericLayoutAdd_1 = require("../../Util/GenericLayoutAdd");
LguiUtil_1 = require("../../Util/LguiUtil");
class TipsListView
{
    constructor()
    {
        this.U2o = void 0;
        this.OnInstanceRefresh = (t, i, e, s) =>
        {
            var n = new InstanceDungeonCostTip;
            return n.SetRootActor(i.GetOwner(), !0),
            {
                Key: t,
                Value: n
            }
        }
    }
    Initialize(t)
    {
        this.U2o = new GenericLayoutAdd_1.GenericLayoutAdd(t; this.OnInstanceRefresh)
    }
    AddItemByKey(t)
    {
        var i = this.U2o.GetLayoutItemByKey(t);
        return i || (this.U2o.AddItemToLayout([t]), (i = this.U2o.GetLayoutItemByKey(t)).SetStarVisible(!1); i.SetIconVisible(!1); i.SetLeftText(""); i.SetRightText("")), i
    }
    Clear()
    {
        this.U2o.ClearChildren()
    }
}
exports.TipsListView = TipsListView;
class InstanceDungeonCostTip extends UiComponentsAction_1.UiComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.gFo = void 0;
        this.fFo = () =>
        {
            this.gFo?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UITexture], [4, UE.UISprite]];
        this.BtnBindInfo = [[2;
this.fFo]]
    }
    SetClickHelpFunc(t)
    {
        this.gFo = t
    }
    SetLeftText(t)
    {
        this.GetText(0).SetText(t)
    }
    SetLeftTextNew(t, ...i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t, ...i)
    }
    SetRightText(t)
    {
        this.GetText(1).SetText(t)
    }
    SetHelpButtonVisible(t)
    {
        this.GetButton(2).RootUIComp.SetUIActive(t)
    }
    SetIconVisible(t)
    {
        this.GetTexture(3).SetUIActive(t)
    }
    SetStarVisible(t)
    {
        this.GetSprite(4).SetUIActive(t)
    }
    SetIconByPath(t)
    {
        this.GetTexture(3).SetUIActive(!0);
        this.SetTextureByPath(t; this.GetTexture(3))
    }
    SetIconByItemId(t)
    {
        this.GetTexture(3).SetUIActive(!0);
        this.SetItemIcon(this.GetTexture(3), t)
    }
    SetSprStarByPath(t)
    {
        this.GetSprite(4).SetUIActive(!0);
        this.SetSpriteByPath(t; this.GetSprite(4), !1)
    }
    SetSprStarChangeColor(t)
    {
        var i = this.GetSprite(4);
        i.SetChangeColor(t, i.changeColor)
    }
}
exports.InstanceDungeonCostTip = InstanceDungeonCostTip;
//# sourceMappingURL=TipsListView.js.map
