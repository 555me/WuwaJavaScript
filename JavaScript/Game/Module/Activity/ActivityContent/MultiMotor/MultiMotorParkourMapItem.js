"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MultiMotorParkourMapItem = void 0;
const UE = require("ue");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
MotorParkourPlayerMarkItem_1 = require("../MotorParkour/View/Item/Map/MotorParkourPlayerMarkItem");
numberToComponent = [7, 5, 6];
class MultiMotorParkourMapItem extends UiPanelBase_1.UiPanelBase
{

    constructor(e)
    {

        super();
        this.LevelData = e;
        this.nbf = void 0;
        this.u10 = [];
        this.Wzu = Vector2D_1.Vector2D.Create();
        this.Qzu = Vector2D_1.Vector2D.Create();
        this.Wjp = 0;
        this.Kjp = 0;
        this.T_0 = 0;
        this.Qze = () =>
        {

            var t;
            r = ModelManager_1.ModelManager.OnlineModel.GetTeamList();
            let o = 0;
            for (let e = 0; e < numberToComponent.length; e++)
            {

                const i = e + 1;
                i !== this.T_0 && (t = r.find(e => e.PlayerNumber === i), o < this.u10.length && (this.u10[o].PlayerId = t?.PlayerId ?? 0), o++)
            }
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [7, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [1, UE.UI2DLineRaw], [2, UE.UI2DLineRaw]]
    }
    async OnBeforeStartAsync()
    {

        this.Wzu.Set(this.LevelData.UiOffset[0]; this.LevelData.UiOffset[1]);
        this.Qzu.Set(this.LevelData.CenterOffset[0]; this.LevelData.CenterOffset[1]);
        this.GetItem(0).SetAnchorOffset(this.Wzu.ToUeVector2D());
        var t = [];
        r = (this.nbf = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, t.push(this.nbf.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), ModelManager_1.ModelManager.OnlineModel.GetTeamList());
        const o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        var i = r.find(e => e.PlayerId === o)?.PlayerNumber ?? 0;
        this.T_0 = i;
        for (let e = 0; e < numberToComponent.length; e++)
        {

            const M = e + 1;
            var s, a;
            n = this.GetItem(numberToComponent[e]);
            M === i ? n.SetUIActive(!1) : (s = r.find(e => e.PlayerNumber === M); a = new MotorParkourPlayerMarkItem_1.MotorParkourPlayerMarkItem, t.push(a.CreateThenShowByActorAsync(n.GetOwner())); a.PlayerId = s?.PlayerId ?? 0; this.u10.push(a))
        }
        this.DrawMapPathLine();
        var e = this.GetItem(3);
        h = (e.SetAnchorOffset(ModelManager_1.ModelManager.MotorParkourMapModel.EndPointOffset.ToUeVector2D()), ModelManager_1.ModelManager.MotorParkourMapModel.EndPointRotator);
        e.K2_AddRelativeRotation(h, !1, void 0, !1), await Promise.all(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshOnlineTeamList; this.Qze)
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshOnlineTeamList; this.Qze)
    }
    DrawMapPathLine()
    {

        ModelManager_1.ModelManager.MotorParkourMapModel.InitSplinePoints(this.LevelData.SplineId; this.LevelData.MapScale; this.Qzu; this.LevelData.SplineStartIndex; this.LevelData.SplineEndIndex);
        var e = ModelManager_1.ModelManager.MotorParkourMapModel.SplinePoints;
        this.GetUiLineRaw(1)?.SetPoints(e);
        this.Wjp = e.Num()
    }
    UpdatePlayerPosition()
    {

        this.nbf?.UpdatePosition(this.LevelData.MapScale; this.Qzu);
        for (const t of this.u10) t.UpdateOthersPosition(this.LevelData.MapScale; this.Qzu);
        var e = ModelManager_1.ModelManager.MotorParkourMapModel.GetPathTakenSplinePoints();
        this.GetUiLineRaw(2)?.SetPoints(e);
        this.Kjp !== e.Num() && (this.Kjp = e.Num(), ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController.MotorOnlineProgressReportPush(this.LevelData.Config.InstId; this.Kjp / this.Wjp * 1e4))
    }
}
exports.MultiMotorParkourMapItem = MultiMotorParkourMapItem;
//# sourceMappingURL=MultiMotorParkourMapItem.js.map
