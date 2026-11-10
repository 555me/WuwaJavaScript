"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGeneralObtainView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
MultiTemplateComponent_1 = require("../../../../../Util/ScrollView/MultiTemplateComponent");
RoverlikeBlessingCardItem_1 = require("../Card/RoverlikeBlessingCardItem");
RoverlikePropCardItem_1 = require("../Card/RoverlikePropCardItem");
RoverlikeReinforcementCardItem_1 = require("../Card/RoverlikeReinforcementCardItem");
RoverlikeActionViewBase_1 = require("./RoverlikeActionViewBase");
class AttributeGridData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem
    }
}
class PropGridData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new RoverlikePropCardItem_1.RoverlikePropCardItem
    }
}
class ReinforcementGridData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 2
    }
    CreateProxy()
    {
        return new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem
    }
}
class RoverlikeGeneralObtainView extends RoverlikeActionViewBase_1.RoverlikeActionViewBase
{
    constructor()
    {
        super(...arguments);
        this._Uv = void 0;
        this.Scg = [];
        this.pFe = () =>
        {
            this.RefreshObtainList()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UISprite], [8, UE.UISprite], [9, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.pFe]]
    }
    OnStart()
    {
        var e = new Map([[0;
this.GetItem(3)], [2;
this.GetItem(4)], [1;
this.GetItem(5)]]);
        this._Uv = new MultiTemplateComponent_1.MultiTemplateComponent(this.GetItem(2), e);
        this.RefreshObtainList(!1)
    }
    Knv(e)
    {
        var t = [];
        for (const a of e) switch (a.Type)
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                var r = {
                    BlessId: a.ConfigId,
                    IncId: a.IncId,
                    AllowToggleInteract: !1
                };
                i = new AttributeGridData;
                i.Data = r, t.push(i);
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance:
                r = {
                    ConfigId: a.ConfigId,
                    IncId: a.IncId,
                    AllowToggleInteract: !1
                };
                i = new ReinforcementGridData;
                i.Data = r, t.push(i);
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                var o = {
                    ConfigId: a.ConfigId,
                    IncId: a.IncId,
                    IsInGame: !0
                };
                s = new PropGridData;
                s.Data = o, t.push(s);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 通用获得界面不支持该类型Entry", ["Type", a.Type])
        }
        return t
    }
    RefreshObtainList(e = !0)
    {
        var t = ModelManager_1.ModelManager.RoverlikeModel.ActionData.PopObtainParam();
        t ? (this.Scg.length = 0; this.Scg.push(...this.Knv(t.Entries)); this.Smu(t.IsLose); this._Uv?.RefreshByData(this.Scg, !0); this.Joy(t.IsLose); this.mGe(t.IsLose, t.Entries), e ? this.Qby(t.IsLose) : this.UiViewSequence.StartSequenceName = t.IsLose ? "StartLose" : "StartGet") : this.CloseMe()
    }
    Qby(e)
    {
        this.PlayOrReplaySequence(e ? "Lose" : "Get")
    }
    Joy(e)
    {
        var t = this.GetTexture(6);
        t = (t.SetChangeColor(e, t.changeColor); this.GetSprite(7));
        t = (t.SetChangeColor(e, t.changeColor); this.GetSprite(8));
        t = (t.SetChangeColor(e, t.changeColor); this.GetSprite(9));
        t = (t.SetChangeColor(e, t.changeColor); this.GetText(1));
        t.SetChangeColor(e, t.changeColor)
    }
    mGe(e, t)
    {
        let r = "";
        switch (t[0].Type)
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                r = e ? "RoverRogue_HintLoseBlessing" : "RoverRogue_HintGetBlessing";
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance:
                r = e ? "RoverRogue_HintLoseHint" : "RoverRogue_HintGetHint";
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                r = e ? "RoverRogue_HintLoseItem" : "RoverRogue_HintGetItem"
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r)
    }
    Smu(e)
    {
        var t = this._Uv?.GetUiAnimController();
        t && (t.AnimName = e ? "Start2" : "Start"; t.PlayFromIndex = 0)
    }
}
exports.RoverlikeGeneralObtainView = RoverlikeGeneralObtainView;
//# sourceMappingURL=RoverlikeGeneralObtainView.js.map
