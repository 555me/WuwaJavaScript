"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleLinkModel = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../../NewWorld/Character/Common/CharacterNameDefines");
SequenceDefine_1 = require("../../Plot/Sequence/SequenceDefine");
BattleLinkController_1 = require("./BattleLinkController");
BattleLinkDefine_1 = require("./BattleLinkDefine");
THREE_ROLE = 3;
TWO_ROLE = 2;
ACTIVITY_ID = 102600001;
LINK_COMMON_PARAM_ROW = 1;
DEFAULT_COMP_NAME = "WeaponCase";
class BattleLinkModel extends ModelBase_1.ModelBase
    {
        constructor()
        {
            super(...arguments);
            this.swa = void 0;
            this.hwa = void 0;
            this.gml = void 0;
            this.OUu = void 0;
            this.qUu = void 0;
            this.NUe = -1;
            this.Oll = -1;
            this.Wke = void 0;
            this.V1l = !1;
            this.H1l = !1;
            this.xld = 0;
            this.JKa = void 0;
            this.kJa = void 0;
            this.KZa = void 0;
            this.uul = !1;
            this.Yul = void 0;
            this.zul = void 0;
            this.as1 = void 0;
            this.g6_ = void 0;
            this.GUu = void 0;
            this.TLd = 0;
            this.NewLinkGmTest = !1;
            this.ZKa = 0;
            this.Ih1 = 0;
            this.Er1 = 0
        }
        OnInit()
        {
            return !0
        }
        OnLeaveLevel()
        {
            return this.swa && ActorSystem_1.ActorSystem.Put("BattleLinkModel.OnLeaveLevel"; this.swa);
            this.swa = void 0;
            this.hwa = void 0;
            this.gml = void 0;
            this.OUu?.clear();
            this.qUu?.clear();
            this.NUe = -1;
            this.Oll = -1;
            this.V1l = !1;
            this.H1l = !1;
            this.zul = void 0;
            this.uul = !1;
            this.JKa = void 0;
            this.ZKa = 0;
            this.Ih1 = 0;
            this.Er1 = 0;
            this.NewLinkGmTest = !1, !(this.TLd = 0)
        }
        b$1(t)
        {
            if (this.zul)
            {
                var e = [];
                for (const i of this.zul) t.includes(i) || (e.push(i); this.OUu?.delete(i); this.qUu?.delete(i));
                for (const s of e) this.zul.splice(this.zul.indexOf(s), 1)
            }
            else this.OUu?.clear();
            this.qUu?.clear()
        }
        Jul()
        {
            if (this.CheckInNewBattleLink()) return this.Wke;
            if (!this.CheckInSpecialBattleLink())
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                if (!this.Yul)
                {
                    var i = ConfigManager_1.ConfigManager.DreamLinkConfig?.GetActivityConfig(ACTIVITY_ID);
                    if (!i) return;
                    var s, r;
                    i = i.PreloadRoleIds;
                    this.Yul = new Map;
                    for ([s, r] of i.entries())
                    {
                        var o = r.split(";
                            ").map(t=>parseInt(t));
                            this.Yul.set(s, o)
                        }
                    }
                    let t = this.Yul.get(e);
                    return t = t || this.Wke
                }
                if (this.TLd)
                {
                    i = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkPreloadConfig(this.TLd);
                    if (i)
                    {
                        var a = [...i.RoleIdList];
                        n = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(LINK_COMMON_PARAM_ROW);
                        for (const l of a)
                        {
                            let t = l;
                            n?.ChangeGenderMap.has(l) && (h = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(l)) && h.Gender !== ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() && (t = n?.ChangeGenderMap.get(l) ?? l, a[a.indexOf(l)] = t);
                            var h = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(t)?.MeshId;
                            h && (void 0 === this.as1 && (this.as1 = new Map); this.as1.set(t, h))
                        }
                        return a
                    }
                }
            }
            SetRoleIdList(e)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[BattleLink]设置角色列表", ["roleIdList", e]);
                this.Wke = [...e];
                let i = !0;
                if (this.CheckInNewBattleLink())
                {
                    var s = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItems();
                    if (s)
                    {
                        this.as1?.clear();
                        this.g6_?.clear();
                        this.xld = 0;
                        var t = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(LINK_COMMON_PARAM_ROW);
                        for (const n of s)
                        {
                            var r;
                            o = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(n.GetConfigId);
                            e.includes(o) && ((r = ((ModelManager_1.ModelManager.CreatureModel?.GetEntity(n.GetCreatureDataId()))?.Entity)?.GetComponent(0)?.GetModelId() ?? 0) && (void 0 === this.as1 && (this.as1 = new Map); this.as1.set(o, r)); r = t?.MorphModelIdMap.get(r)) && (void 0 === this.g6_ && (this.g6_ = new Map); this.g6_.set(o, r))
                        }
                        1 === s.length && (s = ModelManager_1.ModelManager.RogueBattleModel.GetLinkIdByRoleIdList(e), (s = ConfigManager_1.ConfigManager.BattleLinkConfig?.GetLinkDataConfig(s))?.IsEnableOneRoleBurst) && (s = s.OneRoleBurstTeammateId; a = ConfigManager_1.ConfigManager.BattleLinkConfig?.GetRoleConfig(s)) && (a = a.RoleId; this.as1?.set(a, s), e.push(a); this.xld = a)
                    }
                }
                else this.CheckInSpecialBattleLink() && (i = !1);
                if (this.V1l = !1; this.H1l = !1; e.length === THREE_ROLE ? this.V1l = !0 : e.length === TWO_ROLE && (this.H1l = !0); this.V1l || this.H1l)
                {
                    let t = e[0];
                    i && (s = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem) && (t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(s.GetConfigId));
                    var a = [...e];
                    a.splice(e.indexOf(t), 1), a.splice(1, 0, t);
                    this.Wke = a;
                    this.Oll = t
                }
                else this.Oll = -1
            }
            PreloadRes()
            {
                const t = new CustomPromise_1.CustomPromise;
                if (this.zul && this.Wke && this.zul.length >= this.Wke.length)
                {
                    let e = !0;
                    var i = this.Wke.length;
                    for (let t = 0; t < i; t++)
                        if (!this.zul.includes(this.Wke[t]))
                        {
                            e = !1;
                            break
                        } if (e)
                    {
                        const t = new CustomPromise_1.CustomPromise;
                        return t.SetResult(!0), t
                    }
                }
                this.zul = this.Jul();
                this.zul || (this.zul = []);
                const e = this.zul;
                this.OUu || (this.OUu = new Map);
                for (const r of e)
                {
                    var s = {
                        RoleId: r
                    };
                    this.OUu.set(r, s);
                    this.g6_?.has(r) && (this.qUu || (this.qUu = new Map); this.qUu.has(r) || (s = {
                        RoleId: r
                    }; s = {
                        RoleId: r,
                        LinkRoleData: s
                    }; this.qUu.set(r, s)))
                }
                return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[BattleLink]开始预加载资源", ["roleIdList";
this.zul]);
                this.O_1().then(() =>
                {
                    this.$sl(e).then(() =>
                    {
                        this.q_1(e).then(() =>
                        {
                            this.$Za();
                            this.ResetMainBp();
                            t.SetResult(!0)
                        }).catch(() =>
                        {
                            t.SetResult(!1)
                        })
                    }).catch(() =>
                    {
                        t.SetResult(!1)
                    })
                }).catch(() =>
                {
                    t.SetResult(!1)
                }), t
            }
            PreloadTeamRoleRes()
            {
                var t = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamRoleConfigIdList(!1, !0);
                return t ? (this.SetRoleIdList(t); this.b$1(t)) : this.b$1([]);
                this.PreloadRes()
            }
            SetPreloadConfigId(t)
            {
                ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkPreloadConfig(t) && (this.TLd = t)
            }
            async O_1()
            {
                var t = [];
                t.push(this.cwa());
                this.CheckInDreamLink() ? (t.push(this.mwa(BattleLinkDefine_1.THREE_ROLE_SEQ_PATH)), t.push(this.mwa(BattleLinkDefine_1.TWO_ROLE_SEQ_PATH))) : (t.push(this.mwa(BattleLinkDefine_1.THREE_ROLE_SEQ_NEW_PATH)), t.push(this.mwa(BattleLinkDefine_1.TWO_ROLE_SEQ_NEW_PATH))), await Promise.all(t)
            }
            async $sl(t)
            {
                const s = [];
                t.forEach((t, e) =>
                {
                    var i = this.FUu(t);
                    i ? s.push(this.Wll(t, i.Id, i.CharacterDataAsset)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]找不到roleId的配置", ["roleid", t]);
                    this.g6_?.has(t) && ((i = this.NUu(t)) ? s.push(this.Wll(t, i.Id, i.CharacterDataAsset)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]找不到roleId的变身配置", ["roleid", t]))
                }), await Promise.all(s)
            }
            async q_1(t)
            {
                this.GUu = [];
                const s = !this.CheckInDreamLink();
                t.forEach((t, e) =>
                {
                    var i;
                    s ? ((i = this.as1?.get(t)) && this.VUu(t, i, !0), (i = this.g6_?.get(t)) && this.VUu(t, i, !0)) : this.VUu(t)
                }), await Promise.all(this.GUu);
                this.GUu = void 0
            }
            VUu(e, i, t)
            {
                var s;
                r = this.GUu;
                o = i && i === this.g6_?.get(e);
                a = (o ? this.qUu?.get(e)?.LinkRoleData : this.OUu?.get(e))?.DataAsset;
                n = (a ? (a.CharacterActorClass && (s = UE.KismetSystemLibrary.GetPathName(a.CharacterActorClass), r.push(this.dwa(e, i, s))), a.Cos_Pose_AnimSequence && (s = UE.KismetSystemLibrary.GetPathName(a.Cos_Pose_AnimSequence), r.push(this.Ral(e, i, s)))) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]找不到角色对应的DA", ["roleid", e]), o ? this.NUu(e) : this.FUu(e));
                if (n)
                    if (1 === n.NeedLoadMesh && (a = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e)?.MeshId) && (s = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(0, a.toString())?.网格体?.ToAssetPathName()) && s.length && "None" !== s && r.push(this.xsh(e, i, s)), t)
                    {
                        var h = n.WeaponMeshList.length;
                        l = n.WeaponAnimList.length;
                        _ = n.CompNameList.length;
                        for (let t = 0; t < h; t++) r.push(this.xsh(e, i, n.WeaponMeshList[t], !0, t < _ ? n.CompNameList[t] : DEFAULT_COMP_NAME));
                        for (let t = 0; t < l; t++) r.push(this.Ral(e, i, n.WeaponAnimList[t], !0, t < _ ? n.CompNameList[t] : DEFAULT_COMP_NAME))
                    }
                else 1105 === e && (r.push(this.xsh(e, i, BattleLinkDefine_1.ZHEZHI_WEAPON_MESH, !0)), r.push(this.Ral(e, i, BattleLinkDefine_1.ZHEZHI_WEAPON_ANIM, !0)));
                else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]找不到roleId的配置", ["roleid", e])
            }
            async cwa()
            {
                const e = new CustomPromise_1.CustomPromise;
                var t = this.CheckInDreamLink() ? BattleLinkDefine_1.BATTLE_LINK_BP_PATH : BattleLinkDefine_1.BATTLE_LINK_BP_NEW_PATH;
                return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class; t =>
                {
                    t ? (this.swa && ActorSystem_1.ActorSystem.Put("BattleLinkModel.LoadMainBp"; this.swa); this.swa = ActorSystem_1.ActorSystem.Get(t, MathUtils_1.MathUtils.DefaultTransformDouble)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载BP_SplitScreen失败");
                    e.SetResult()
                }, 100), e.Promise
            }
            async Wll(i, s, t)
            {
                const r = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_SplitScreenCharacterData_C; t =>
                {
                    var e;
                    t ? ((e = this.jUu(i, s)) && (e.DataAsset = t); r.SetResult()) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载角色DA失败")
                }, 100), r.Promise
            }
            async Ral(i, s, r; o = !1; a = DEFAULT_COMP_NAME)
            {
                const n = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.AnimSequence; t =>
                {
                    var e;
                    t ? (e = this.jUu(i, s)) && (o ? (e.WeaponAnimMap || (e.WeaponAnimMap = new Map), e.WeaponAnimMap.set(a, t)) : e.Anim = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载anim失败", ["roleId", i], ["path", r]);
                    n.SetResult()
                }, 100), n.Promise
            }
            async dwa(i, s, t)
            {
                const r = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class; t =>
                {
                    var e;
                    t ? (e = this.jUu(i, s)) && (e.SeqBpClass = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载角色SeqBp失败");
                    r.SetResult()
                }, 100), r.Promise
            }
            async mwa(e)
            {
                const i = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence; t =>
                {
                    t ? e === BattleLinkDefine_1.THREE_ROLE_SEQ_PATH || e === BattleLinkDefine_1.THREE_ROLE_SEQ_NEW_PATH ? this.hwa = t : this.gml = t : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载Seq失败", ["path", e]);
                    i.SetResult()
                }, 100), i.Promise
            }
            async xsh(i, s, r; o = !1; a = DEFAULT_COMP_NAME)
            {
                const n = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.SkeletalMesh; t =>
                {
                    var e;
                    t ? (e = this.jUu(i, s)) && (o ? (e.WeaponMeshMap || (e.WeaponMeshMap = new Map), e.WeaponMeshMap.set(a, t)) : e.Mesh = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 68, "[BattleLink]加载Mesh失败", ["roleId", i], ["path", r]);
                    n.SetResult()
                }, 100), n.Promise
            }
            CheckSplitScreenRes()
            {
                return this.swa ? this.V1l || this.H1l ? this.V1l && !this.hwa ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 68, "[BattleLink]播放分屏时资源没准备好: ThreeRoleSeq"), !1) : !(this.H1l && !this.gml && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 68, "[BattleLink]播放分屏时资源没准备好: TwoRoleSeq"), 1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 68, "[BattleLink]非三人或双人队伍, 播放分屏检查seq失败"), !1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 68, "[BattleLink]播放分屏时资源没准备好: MainBp"), !1)
            }
            $Za()
            {
                this.swa && (this.swa.End(); this.NUe = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); this.swa.D_K2_SetActorLocation(this.GetBpLocation(), !1, void 0, !1); this.swa.SetActorHiddenInGame(!0))
            }
            ResetMainBp()
            {
                var t;
                this.swa && (this.swa.Reset(); this.V1l ? (this.swa.E_LinkPos_1 = 0; this.swa.E_LinkPos_2 = .5; this.swa.E_LinkPos_3 = 1) : (this.swa.E_LinkPos_1 = 1; this.swa.E_LinkPos_2 = 0); t = [this.swa.CharacterActor_1;
this.swa.CharacterActor_2]; this.V1l && t.push(this.swa.CharacterActor_3), t.forEach((t, e) =>
                {
                    if (!(e >= this.Wke.length))
                    {
                        var i = this.Wke[e];
                        s = this.HUu(i);
                        s = this.jUu(i, s);
                        r = s?.SeqBpClass;
                        r = (t?.SetChildActorClass(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[BattleLink]分屏Bp设置ChildActor", ["roleId", i], ["class", r]), t?.ChildActor?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass()));
                        if (r)
                        {
                            var o = s?.Mesh;
                            r = (o && r.SetSkeletalMesh(o), s?.WeaponMeshMap);
                            if (r)
                                for (var [a, n] of r.entries())
                                {
                                    let e = void 0;
                                    var h = t?.ChildActor?.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
                                    if (h)
                                        for (let t = 0; t < h.Num(); t++)
                                        {
                                            var l = h.Get(t);
                                            if (l.IsA(UE.SkeletalMeshComponent.StaticClass()) && l.GetName() === a)
                                            {
                                                e = l;
                                                break
                                            }
                                        }
                                    e && (e.SetSkeletalMesh(n); e.SetVisibility(!0); e.SetActive(!0))
                                }
                        }
                        o = s?.DataAsset;
                        o && this.Xsl(e, i, o)
                    }
                }))
            }
            Xsl(t, e, i)
            {
                if (this.swa)
                {
                    var s;
                    r = this.swa;
                    switch (t)
                    {
                        case 0:
                            r.PointLight1_Location = i.PointLight_Location;
                            r.PointLight1_ToonLightColor = i.PointLight_Color;
                            r.EyeLightSimulation_Color1 = i.EyeLightSimulation_Color, r.IsA(UE.BP_SplitScreen_New_C.StaticClass()) && ((s = r).LightYaw1 = i.LightYaw; s.FaceLightYaw1 = i.FaceLightYaw; s.RoleId1 = e);
                            break;
                        case 1:
                            r.PointLight2_Location = i.PointLight_Location;
                            r.PointLight2_ToonLightColor = i.PointLight_Color;
                            r.EyeLightSimulation_Color2 = i.EyeLightSimulation_Color, r.IsA(UE.BP_SplitScreen_New_C.StaticClass()) && ((s = r).LightYaw2 = i.LightYaw; s.FaceLightYaw2 = i.FaceLightYaw; s.RoleId2 = e);
                            break;
                        case 2:
                            r.PointLight3_Location = i.PointLight_Location;
                            r.PointLight3_ToonLightColor = i.PointLight_Color;
                            r.EyeLightSimulation_Color3 = i.EyeLightSimulation_Color, r.IsA(UE.BP_SplitScreen_New_C.StaticClass()) && ((s = r).LightYaw3 = i.LightYaw; s.FaceLightYaw3 = i.FaceLightYaw; s.RoleId3 = e)
                    }
                }
            }
            XZa(e, i, s)
            {
                var r = i.ChildActor;
                if (r)
                {
                    i = r.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                    if (i)
                    {
                        let t = void 0;
                        t = (t = i.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE)) || i.GetAnimInstance();
                        i = this.HUu(e);
                        i = this.jUu(e, i);
                        if (s)
                        {
                            s = i?.Anim;
                            s = t?.PlaySlotAnimationAsDynamicMontage(s, SequenceDefine_1.ABP_Seq_Slot_Name, 0, 0, 1, 1);
                            s && (t?.Montage_Pause(s), i) && (i.Montage = s)
                        }
                        else
                        {
                            s = i?.Montage;
                            s = (s && (t?.Montage_Resume(s); i.Montage = void 0), i?.WeaponAnimMap);
                            if (s)
                                for (var [o, a] of s.entries())
                                {
                                    let e = void 0;
                                    var n = r.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
                                    if (n)
                                        for (let t = 0; t < n.Num(); t++)
                                        {
                                            var h = n.Get(t);
                                            if (h.IsA(UE.SkeletalMeshComponent.StaticClass()) && h.GetName() === o)
                                            {
                                                e = h;
                                                break
                                            }
                                        }
                                    e && e.PlayAnimation(a, !1)
                                }
                        }
                    }
                    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[BattleLink]找不到ChildActor的骨骼网格体", ["roleId", e])
                }
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[BattleLink]分屏Bp的ChildActor为空", ["roleId", e])
            }
            $Uu(t)
            {
                for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems())
                    if (t === ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(e.GetConfigId)) return !!(e.EntityHandle?.Entity?.GetComponent(321))?.IsMorphing();
                return !1
            }
            PlayRoleAnim(t = !1)
            {
                this.swa && (this.XZa(this.Wke[0]; this.swa.CharacterActor_1, t); this.XZa(this.Wke[1]; this.swa.CharacterActor_2, t); this.V1l) && this.XZa(this.Wke[2]; this.swa.CharacterActor_3, t)
            }
            PlayRoleLinkAudio()
            {
                var e = ConfigManager_1.ConfigManager.DreamLinkConfig?.GetActivityConfig(ACTIVITY_ID);
                if (ConfigManager_1.ConfigManager.DreamLinkConfig && e)
                {
                    var i = e.FirstWhiteCatDungeonId;
                    if (this.V1l && this.NUe === i)
                    {
                        let t = !0;
                        for (const s of this.Wke) t = t && e.PlotRoleLinkTeam.includes(s);
                        if (t) return i = e.PlotRoleLinkAudio, AudioSystem_1.AudioSystem.PostEvent(i), void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BattleLink]播放剧情Link语音.", ["Event", i]))
                    }
                    this._ml()
                }
            }
            _ml()
            {
                var t;
                this.Oll < 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 43, "[BattleLink]播放Link语音时获取当前角色失败", ["RoleId";
this.Oll]) : (t = 0 !== this.xld ? this.xld : this.Oll, (t = this.FUu(t, !0)) ? (t = t.RoleLinkAudio, AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[BattleLink]播放主控角色Link语音", ["Event", t])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 43, "[BattleLink]播放Link语音时获取当前角色配置失败", ["RoleId";
this.Oll]))
            }
            InitBeforeStart()
            {
                var t;
                this.swa && this.swa.IsA(UE.BP_SplitScreen_New_C.StaticClass()) && (t = this.swa; this.V1l ? (t.IsThree = !0; t.Width = 38) : (t.IsThree = !1; t.Width = 28))
            }
            GetSplitScreenMainBp()
            {
                return this.swa
            }
            GetSplitScreenSeq()
            {
                return this.V1l ? this.hwa : this.H1l ? this.gml : void 0
            }
            GetLinkDuration()
            {
                return this.kJa || (this.kJa = CommonParamById_1.configCommonParamById.GetIntConfig("LinkPrepareDuration"));
                this.kJa
            }
            GetBpLocation()
            {
                return this.KZa || (this.KZa = new UE.VectorDouble(0, 0, -3e3));
                this.KZa
            }
            CheckInBattleLink()
            {
                return this.CheckInNewBattleLink() || this.CheckInDreamLink() || this.CheckInSpecialBattleLink()
            }
            CheckInNewBattleLink()
            {
                var t, e;
                return !(!this.NewLinkGmTest || 0 !== this.TLd) || !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t); e = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(LINK_COMMON_PARAM_ROW), !t?.InstSubType) || !e?.InstSubTypeList.includes(t.InstSubType))
            }
            CheckInDreamLink()
            {
                var t, e;
                return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); 23 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.InstSubType || !(!(e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("LinkInstanceIds")) || !e.includes(t)))
            }
            CheckInSpecialBattleLink()
            {
                var t, e;
                return !(!this.NewLinkGmTest || 0 === this.TLd) || !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t); e = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(LINK_COMMON_PARAM_ROW), !t?.Id) || !e?.InstIdList.includes(t.Id))
            }
            GetSpecialLinkEnergyButton()
            {
                var t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
                t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t);
                e = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(LINK_COMMON_PARAM_ROW);
                return t?.Id && e && e.InstIdList.includes(t.Id) ? e.LinkEnergyButtonMap.get(t.Id) ?? "" : ""
            }
            IsNewLinkGmTest()
            {
                return this.NewLinkGmTest
            }
            SetNewLinkGmTest(t)
            {
                this.NewLinkGmTest = t
            }
            GetLinkStatus()
            {
                return this.ZKa
            }
            CanUseLinkSkill(t = void 0)
            {
                if (2 !== this.ZKa && 3 !== this.ZKa) return !1;
                if (this.uul) return !1;
                let e = t;
                return !(!(e = e || ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id) || this.HasLinkEntityId(e))
            }
            ResetLinkSkillStatus()
            {
                this.SetLinkSkillInCd(!1);
                this.JKa = void 0
            }
            UpdateLinkStatus(t; e = void 0)
            {
                this.ZKa = t;
                this.SetLinkSkillInCd(!1);
                0 === t ? (this.JKa = void 0, ControllerHolder_1.ControllerHolder.BattleLinkController.StopLink(), ControllerHolder_1.ControllerHolder.BattleLinkController.SetMessageId(void 0)) : 2 === t ? this.JKa = void 0 : 3 === t ? (e = MathUtils_1.MathUtils.LongToNumber(e || Time_1.Time.Now), ControllerHolder_1.ControllerHolder.BattleLinkController.StartLink(e)) : 4 === t && ControllerHolder_1.ControllerHolder.BattleLinkController.StartLinkExplosion(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBattleLinkStatusChanged, t)
            }
            HandleLinkingStateNotify(t)
            {
                ControllerHolder_1.ControllerHolder.BattleLinkController.SetMessageId(t._Vn);
                0 === t.sT_ ? this.UpdateLinkStatus(2) : this.V1l || this.H1l ? this.V1l && t.sT_ < 3 || this.H1l && t.sT_ < 2 ? this.UpdateLinkStatus(3, t.J8n) : this.UpdateLinkStatus(4) : this.UpdateLinkStatus(0)
            }
            HandleLinkExitNotify(t)
            {
                this.UpdateLinkStatus(0)
            }
            AddLinkEntityId(t)
            {
                this.JKa ? this.JKa.includes(t) || this.JKa.push(t) : this.JKa = [t];
                this.SetLinkSkillInCd(!0)
            }
            HasLinkEntityId(t)
            {
                return !!this.JKa?.includes(t)
            }
            SetLinkSkillInCd(t)
            {
                this.uul !== t && (this.uul = t, BattleLinkController_1.BattleLinkController.SetPlayerUltraSkillEnable(!t))
            }
            HandleNewLinkStateNotify(t, e)
            {
                var i = Number(t.lMs);
                4 === this.Ih1 && 4 !== i && ControllerHolder_1.ControllerHolder.BattleLinkController.OnExitLinkBurst();
                this.Ih1 = i;
                this.Er1 = t.On1
            }
            GetNewLinkStatus()
            {
                return this.Ih1
            }
            GetLinkConfig()
            {
                return ConfigManager_1.ConfigManager.BattleLinkConfig?.GetLinkDataConfig(this.Er1)
            }
            FUu(e; i = !1)
            {
                let s = void 0;
                if (this.CheckInNewBattleLink() || this.CheckInSpecialBattleLink())
                {
                    let t = this.as1?.get(e) ?? 0;
                    i && (t = this.HUu(e));
                    s = ConfigManager_1.ConfigManager.BattleLinkConfig?.GetRoleConfig(t)
                }
                else s = ConfigManager_1.ConfigManager.DreamLinkConfig?.GetRoleConfig(e);
                return s
            }
            NUu(t)
            {
                t = this.g6_?.get(t) ?? 0;
                return ConfigManager_1.ConfigManager.BattleLinkConfig?.GetRoleConfig(t)
            }
            jUu(t, e)
            {
                if (e && 0 !== e && (this.g6_?.get(t) ?? 0) === e) return this.qUu?.get(t)?.LinkRoleData;
                return this.OUu?.get(t)
            }
            HUu(t)
            {
                let e = this.as1?.get(t);
                return (e = this.g6_?.has(t) && this.$Uu(t) ? this.g6_.get(t) : e) ?? 0
            }
        }
        exports.BattleLinkModel = BattleLinkModel;
        //# sourceMappingURL=BattleLinkModel.js.map
