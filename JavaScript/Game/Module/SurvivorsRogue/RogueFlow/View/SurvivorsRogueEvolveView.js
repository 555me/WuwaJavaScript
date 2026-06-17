"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueEvolveView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    SurvivorsRogueRoleStatePanel_1 = require(
        "../../../GameMainView/SurvivorsRogue/ChildPanel/SurvivorsRogueRoleStatePanel"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsRogueCardBase_1 = require("../../Card/SurvivorsRogueCardBase");
class SurvivorsRogueEvolveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CommandIncId = 0, this.Command = void 0, this.eVi = void 0, this.eZd = void 0,
            this.RIr = [], this.tZd = 0, this.wNd = !1, this.iZd = !0, this.xli = () => {
                this.rZd()
                    .then(() => {
                        this.tZd++, this.tZd >= this.RIr.length ? (this.UiViewSequence.CloseSequenceName =
                            this.iZd ? "Close" : "Close01", this.Command.Execute()) : this.Owd(!0, !0)
                    })
            }, this.Wpu = (i, e) => {
                "LevelUp" === i && "LevelUp" === e && (i = this.RIr.at(this.tZd)) && i.PlayTween && (e = i
                    .SourceId, i = this.oZd(i.WeaponEvolveIds), e = this.eZd.GetWeaponGrid(e)) && (e
                    .SetQualityById(i), e.SetLevelUp())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.xli]
        ]
    }
    CloseView() {
        this.CloseMe()
    }
    async rZd() {
        var i = this.RIr.at(this.tZd);
        i && i.PlayTween ? (i = i.SourceId, this.iZd = !1, this.G1a(i), await this.UiViewSequence
            .PlaySequenceAsync("LevelUp", new CustomPromise_1.CustomPromise, !0)) : this.iZd = !0
    }
    async OnBeforeStartAsync() {
        var i;
        this.CommandIncId = this.OpenParam.CommandIncId, this.CommandIncId ? !(i = ModelManager_1.ModelManager
            .SurvivorsRogueModel.CommandQueue.GetCommandByIncId(this.CommandIncId)) || (this.Command = i,
            this.nZd(), i = [], this.eVi = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, i.push(this
                .eVi.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), this.eZd = new SurvivorsRogueRoleStatePanel_1
            .SurvivorsRogueRoleStatePanel(!0, !1), i.push(this.eZd.CreateThenShowByActorAsync(this.GetItem(
                    7)
                .GetOwner())), await Promise.all(i), await this.Z$1(), this.sZd(), this.Owd(!1, !1), this
            .Command.AfterDelete) ? this.CloseMe() : (this.RootActor.OnSequencePlayEvent.Bind(this.Wpu),
            this.Command.BindView(this)) : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37,
            "[SurvivorsRogue] 界面打开时缺少CommandIncId")
    }
    nZd() {
        var i = this.Command.GetViewInfoList();
        this.RIr = i, this.tZd = 0
    }
    OnBeforeShow() {}
    OnAfterShow() {}
    OnBeforeDestroy() {
        this.RootActor.OnSequencePlayEvent.Unbind(), this.Command?.BindView(void 0)
    }
    Refresh() {
        this.nZd(), this.sZd(), this.Owd(!1, !0)
    }
    Owd(e, t) {
        var i = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueEvolveView.Refresh", async () => {
            await this.ShowPromise?.Promise;
            var i = [];
            t && i.push(this.Z$1()), e && (this.iZd ? i.push(this.UiViewSequence.PlaySequenceAsync(
                    "Switch", new CustomPromise_1.CustomPromise, !0)) : i.push(this
                    .UiViewSequence.PlaySequenceAsync("Start", new CustomPromise_1
                        .CustomPromise, !0)), this.iZd = !0), await Promise.all(i), this.wNd &&
                await this.UiViewSequence.PlaySequenceAsync("Up", new CustomPromise_1.CustomPromise,
                    !0)
        });
        this.RunAsyncTask(i)
    }
    async Z$1() {
        var i = this.RIr.at(this.tZd);
        if (i) switch (this.wNd = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.TitleId), i
            .SourceType) {
            case 2:
                var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(i.SourceId),
                    t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRoleEvolve(i
                        .EvolveId),
                    e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.TrialRoleId),
                    e = {
                        Type: 2,
                        Id: i.SourceId,
                        LvUpCount: 0,
                        Index: 0,
                        QualityId: t.Quality,
                        TitleText: e.GetName(),
                        DescId: t.Describe
                    };
                await this.eVi.Apply(e), this.GetItem(3)
                    .SetUIActive(!1);
                break;
            case 1:
                t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(i.SourceId), e =
                    ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponEvolve(i.EvolveId),
                    t = {
                        Type: 1,
                        Id: i.SourceId,
                        LvUpCount: 0,
                        Index: 0,
                        QualityId: e.Quality,
                        TitleId: t.Name,
                        DescId: e.Describe
                    };
                await this.eVi.Apply(t), i.BondId ? (this.wNd = !0, e = ConfigManager_1.ConfigManager
                        .SurvivorsRogueConfig.GetSurvivorsWeapon(i.BondId), this.SetTextureShowUntilLoaded(e
                            .Icon, this.GetTexture(4)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                            "SurvivorsWeaponEvolution_SuperTips", MultiTextLang_1.configMultiTextLang
                            .GetLocalTextNew(e.Name)), this.GetItem(3)
                        .SetUIActive(!0)) : this.GetItem(3)
                    .SetUIActive(!1)
        }
    }
    G1a(e) {
        var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(e),
            t = this.GetTexture(6),
            s = (this.SetTextureShowUntilLoaded(i.Icon, t), t.GetOwner()
                .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass())),
            r = s.Num();
        for (let i = 0; i < r; i++) {
            var o = s.Get(i),
                a = o.GetPlayTween(),
                h = this.eVi.GetTextureIconItem(),
                n = this.eZd.GetWeaponGrid(e)
                .GetRootItem();
            a.from = Vector_1.Vector.Create(h.GetLGUISpaceAbsolutePosition())
                .ToUeVectorOld(), a.to = Vector_1.Vector.Create(n.GetLGUISpaceAbsolutePosition())
                .ToUeVectorOld(), o.Stop(), o.Play()
        }
    }
    sZd() {
        for (const t of this.RIr) {
            var i, e;
            t.WeaponEvolveIds && (i = t.SourceId, e = ModelManager_1.ModelManager.SurvivorsRogueModel.GainData
                .GetWeaponDataByWeaponId(i)) && (e = e.Data.FTd.filter(i => !t.WeaponEvolveIds.includes(i)),
                e = this.oZd(e), this.eZd.GetWeaponGrid(i)
                ?.SetQualityById(e))
        }
    }
    oZd(i) {
        let e = 0;
        for (const s of i) {
            var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponEvolve(s);
            e = Math.max(e, t.Quality)
        }
        return e
    }
}
exports.SurvivorsRogueEvolveView = SurvivorsRogueEvolveView;
//# sourceMappingURL=SurvivorsRogueEvolveView.js.map
