"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PrewarFormationData = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class PrewarFormationData
{

    constructor()
    {

        this.j8 = 0;
        this.Mne = 0;
        this.BIl = 0;
        this.B8 = 0;
        this.Uai = !1;
        this.Aai = -1;
        this.Pai = 0;
        this.xai = 1;
        this.Xy = 0;
        this.HYC = 0
    }
    GetPlayerId()
    {

        return this.j8
    }
    SetPlayerId(t)
    {

        this.j8 = t
    }
    GetConfigId()
    {

        return this.Mne
    }
    SetConfigId(t)
    {

        this.Mne = t
    }
    GetSkinId()
    {

        return this.BIl
    }
    SetSkinId(t)
    {

        this.BIl = t
    }
    IsEmpty()
    {

        return 0 === this.Mne
    }
    IsLeader()
    {

        return this.j8 === ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo()?.qVn
    }
    IsSelf()
    {

        return this.j8 === ModelManager_1.ModelManager.CreatureModel.GetPlayerId()
    }
    GetLevel()
    {

        return this.B8
    }
    SetLevel(t)
    {

        this.B8 = t
    }
    GetIsReady()
    {

        return this.Uai
    }
    SetIsReady(t)
    {

        this.Uai = t
    }
    GetPlayerName()
    {

        return ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamName(this.j8) ?? ""
    }
    GetPlayerOnlineId()
    {

        return ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamOnlineId(this.j8) ?? ""
    }
    SetOnlineNumber(t)
    {

        this.Aai = t
    }
    GetOnlineNumber()
    {

        return this.Aai
    }
    GetLife()
    {

        return this.Pai
    }
    SetLife(t)
    {

        this.Pai = t
    }
    GetMaxLife()
    {

        return this.xai
    }
    SetMaxLife(t)
    {

        this.xai = t
    }
    GetIndex()
    {

        return this.Xy
    }
    SetIndex(t)
    {

        this.Xy = t
    }
    GetMultiSkillBranchId()
    {

        return this.HYC
    }
    SetMultiSkillBranchId(t)
    {

        this.HYC = t
    }
}
exports.PrewarFormationData = PrewarFormationData;
//# sourceMappingURL=PrewarFormationData.js.map
