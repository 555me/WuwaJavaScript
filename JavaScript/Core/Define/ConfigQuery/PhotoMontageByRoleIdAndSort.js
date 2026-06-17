"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhotoMontageByRoleIdAndSort = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhotoMontage_1 = require("../Config/PhotoMontage"),
    DB = "db_photograph.db",
    FILE = "p.拍照.xlsx",
    TABLE = "PhotoMontage",
    COMMAND = "select BinData from `PhotoMontage` where RoleId=? And Sort=?",
    KEY_PREFIX = "PhotoMontageByRoleIdAndSort",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoMontageByRoleIdAndSort.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhotoMontageByRoleIdAndSort.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhotoMontageByRoleIdAndSort.GetConfigList(";
exports.configPhotoMontageByRoleIdAndSort = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${t})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var g = KEY_PREFIX + `#${o}#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (C) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleId", o], ["Sort",
                            t
                        ])) break;
                    var a = void 0;
                    if ([e, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o], [
                            "Sort", t
                        ]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = PhotoMontage_1.PhotoMontage.getRootAsPhotoMontage(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    C.push(a)
                }
                return n && (g = KEY_PREFIX + `#${o}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, C, C
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhotoMontageByRoleIdAndSort.js.map
