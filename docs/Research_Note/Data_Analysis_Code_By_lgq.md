[[Bimodal_Monomodal_Distributions_Analysis分析报告]]
```cpp
%% 兼容双分散和单分散的识别与追踪
% 大小粒子混合
clc
clear
close all
%% 试运行第一帧
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% 可调参数 %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
v_name = '2.mp4';                                                                     % 视频名称（粒子类型_大粒子数_小粒子数_频率_加速度_.mp4）
v = VideoReader(strcat('D:\Lgq\2394',filesep,v_name));
%%
Ns = 2394;Nb = 0; 
sensi_0 = 0.93; edget_0 = 0.05;                                                                      % 颗粒识别中imfindcircle函数的参数
outside_radi = 860; outside_center = [1021,1025];                                                    % 识别颗粒中去除范围外颗粒的deleteoutside函数的参数
all_frame = 1;                                                                         % 选取的视频长度内的总帧数
Frames_gap_Track=10;                                                                                 % 分段追踪的分段间隔
Frames_gap_recognition=1;                                                                            % 识别的帧间隔，并不是每一帧都需要识别
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%% 可调参数 %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% 验证第一帧的掩码圆位置是否正确

parts = split(v_name, '_');
n = 1;


 
img1 = read(v,n); % 读取第n帧的图像
if size(img1,3)==3
    img1 = rgb2gray(img1);                                                    %统一图片格式
end
[X,Y] = meshgrid(1:size(img1,2),1:size(img1,1));
mask = false(size(img1,1),size(img1,2));
for idx_p = 1:size(outside_center,1)
    circle_mask = ((X - outside_center(idx_p,1)).^2 + (Y - outside_center(idx_p,2)).^2)<= outside_radi.^2;
    mask = mask | circle_mask;
end

  b_disk = 2;
 img1(~mask) = 0;
figure;

imshow(img1);hold on
%%

% 追踪第一帧的粒子数量是否正确
img1 = read(v,n);                                                 %颗粒数
centers_small = A999_findoneshot_vbs(img1,n,Nb,Ns,sensi_0,edget_0,outside_radi,outside_center,1,'E:\AAALGQ\shuju',0);

%% 子函数
function [centers_small]=A999_findoneshot_vbs(img1,n,Nb,Ns,sensi,edget,outside_radi,outside_center,idplot,Path_structure,if_save)


if size(img1,3)==3
    img1 = rgb2gray(img1);                                                    %统一图片格式
end


[X,Y] = meshgrid(1:size(img1,2),1:size(img1,1));
mask = false(size(img1,1),size(img1,2));
for idx_p = 1:size(outside_center,1)
    circle_mask = ((X - outside_center(idx_p,1)).^2 + (Y - outside_center(idx_p,2)).^2)<= outside_radi.^2;
    mask = mask | circle_mask;
end

  b_disk = 2;
 img1(~mask) = 0;
 img1 = imerode(img1, strel('disk',b_disk));
% img1(~mask) = 0;
%  se = strel('disk',b_disk);
% 
% img1 = imerode(img1,se);



% 识别大颗粒
if Nb ~= 0
    [centers01, radii01, Dc01] = imfindcircles(img1,[20,24]-b_disk,'Sensitivity',0.93,'EdgeThreshold',0.05,'Method','twostage'); %识别大颗粒

    [rxx,ryy]=meshgrid(radii01);
    Drx=rxx+ryy;
    Drx=Drx-diag(diag(Drx));
    DS=squareform(Drx);

    [centers,~,~] = DeleteOverlapDisks(centers01,radii01,Dc01,DS);  %删掉重叠的颗粒对之中更假的那个
    if size(centers,1)>=Nb
        centers_big=centers(1:Nb,:);
    else
        centers_big=centers;
    end
end



% 识别小颗粒
if Ns ~= 0
    [centers01, radii01, Dc01] = imfindcircles(img1,[13 15]-b_disk,'Sensitivity',sensi,'EdgeThreshold',edget,'Method','twostage'); %识别小颗粒

    [rxx,ryy]=meshgrid(radii01);
    Drx=rxx+ryy;
    Drx=Drx-diag(diag(Drx));
    DS=squareform(Drx);

    [centers,~,~] = DeleteOverlapDisks(centers01,radii01,Dc01,DS);               %删掉重叠的颗粒对之中更假的那个
    centers_small=centers;
end

% 删掉把小颗粒找在大颗粒上的粒子
if Ns*Nb ~= 0
    dx = centers_small(:,1) - centers_big(:,1)';
    dy = centers_small(:,2) - centers_big(:,2)';
    dist_squared = dx.^2 + dy.^2;

    exclude_small = any(dist_squared < 25^2, 2); % m×1 逻辑向量
    centers_small = centers_small(~exclude_small, :);

%     if size(centers_small,1)>=Ns
%         centers_small=centers_small(1:Ns,:);
%     end
end
% 角度识别
if Ns ~= 0
    theta_small = cal_orientation(img1,15,centers_small);
end

if Nb ~= 0
    theta_big = cal_orientation(img1,20,centers_big);
end
% Save
if idplot
figure
    imshow(img1);
    hold on

    if Ns ~= 0
        viscircles(centers_small,(15-b_disk)*ones(size(centers_small,1),1),'edgecolor','c');
        scatter(centers_small(:,1),centers_small(:,2),500,'c.')
        for i = 1:size(centers_small,1)
            dx = 15 * cos(theta_small(i));
            dy = 15 * sin(theta_small(i));
            endX = centers_small(i,1) + dx;
            endY = centers_small(i,2) + dy;
            plot([centers_small(i,1), endX], [centers_small(i,2), endY], 'c-', 'LineWidth', 1.5);
        end
        fprintf('Small count: %d\n', size(centers_small,1));
    end
figure
imshow(img1);
hold on
    if Nb ~= 0
        viscircles(centers_big,(21.8-b_disk)*ones(size(centers_big,1),1),'edgecolor','r');
        scatter(centers_big(:,1),centers_big(:,2),500,'r.')
        for i = 1:size(centers_big,1)
            dx = 20 * cos(theta_big(i));
            dy = 20 * sin(theta_big(i));
            endX = centers_big(i,1) + dx;
            endY = centers_big(i,2) + dy;
            plot([centers_big(i,1), endX], [centers_big(i,2), endY], 'r-', 'LineWidth', 1.5);
        end
        fprintf('Small count: %d\n', size(centers_big,1));
    end
end

if if_save
    structure = table;

    if Ns ~= 0
        centers_small = single(centers_small);
        theta_small = theta_small(:);
        NN_small = size(centers_small, 1);

        structure_small = table;
        structure_small.id = (1:NN_small)';
        structure_small.centers = centers_small;
        structure_small.theta = theta_small;
    else
        structure_small = table;
    end

    if Nb ~= 0
        centers_big = single(centers_big);
        theta_big = theta_big(:);
        NN_big = size(centers_big, 1);

        structure_big = table;
        structure_big.id = (1:NN_big)';
        structure_big.centers = centers_big;
        structure_big.theta = theta_big;
    else
        structure_big = table;
    end

    if ~isempty(structure_small) && ~isempty(structure_big)
        structure = [structure_small; structure_big];
    elseif ~isempty(structure_small)
        structure = structure_small;
    elseif ~isempty(structure_big)
        structure = structure_big;
    else
        structure = table;
    end

    if ~isempty(structure)
        structure.id = (1:height(structure))';
    end

    save([Path_structure, filesep, sprintf('%06d', n), '.structure.mat'], 'structure');
    
end
% 子函数
    function [centers,radii,metric] = DeleteOverlapDisks(centers,radii,metric,DS)
        DiskNum = length(radii);
        D = pdist(centers); %compute the distances between any two disks
        DiskOverlap = find(D < max(DS)*0.8); %if the distance of two disks is smaller than the diameter of the largest disk, they are overlapped.
        DiskDelete = zeros(length(DiskOverlap),1);
        for j = 1: length(DiskOverlap)
            DiskOverlap1 = ceil((2*DiskNum+1-sqrt((2*DiskNum-1)^2-8*DiskOverlap(j)))/2)-1;  % the index of one overlapped disk
            DiskOverlap2 = DiskOverlap(j)+DiskOverlap1-(2*DiskNum-DiskOverlap1)*(DiskOverlap1-1)/2; % the index of the other overlapped disk
            if metric(DiskOverlap1) > metric(DiskOverlap2)  % the disks are in descending order of the fitting coefficient
                DiskDelete(j) = DiskOverlap2;
            else
                DiskDelete(j) = DiskOverlap1;
            end
        end
        centers(DiskDelete,:) = [];
        radii(DiskDelete) = [];
        metric(DiskDelete) = [];
    end

    function theta = cal_orientation(img1,r1,centers01)
        J= adaptthresh(img1,0.7,'NeighborhoodSize',21);
        bw = ~imbinarize(img1,J);
        bwr=imbinarize(zeros(size(bw)));
        r2=round(r1-2);
        imgDiskL = getnhood(strel('disk',r2,0));
        for ii = 1:size(centers01,1)
            bwr(max(round(centers01(ii,2))-r2,1):min(round(centers01(ii,2))+r2,2040),...
                max(round(centers01(ii,1))-r2,1):min(round(centers01(ii,1))+r2,2040))= ...
                bw(max(round(centers01(ii,2))-r2,1):min(round(centers01(ii,2))+r2,2040),...
                max(round(centers01(ii,1))-r2,1):min(round(centers01(ii,1))+r2,2040)) & ...
                imgDiskL(1:(min(round(centers01(ii,2))+r2,2040)-max(round(centers01(ii,2))-r2,1)+1), ...
                1:(min(round(centers01(ii,1))+r2,2040)-max(round(centers01(ii,1))-r2,1)+1));        %仅取出颗粒周围像素
        end
        bwr = imclose(bwr,strel('disk',1));                                         %连续亮点区域闭合
        bwr2 = bwareaopen(bwr, 50);
        [centers02, ~, ~] = imfindcircles(bwr2,[6,7],'Sensitivity',0.95,'EdgeThreshold',0.03,'Method','twostage'); %识别小颗粒
        [idx,~]=dsearchn(centers02,centers01);
        centers02=centers02(idx,:);
        centers_degree=centers02-centers01;
        theta=atan2(centers_degree(:,2),centers_degree(:,1));
    end

end

function A1_identify(numFrams,Path_structure,sensi_0,edget_0,v,Frames_gap_recognition, Nb, Ns,outside_radi, outside_center)
parfor idx = 1:numFrams
    file_b = fullfile(Path_structure,   sprintf('%06d.structure.mat', idx));


    if   ~exist(file_b, 'file')                                         %这是兼容性补充，对于单分散和双分散情况都适用
        sensi = sensi_0;
        edget = edget_0;
        img1 = read(v, 1 + (idx-1) * Frames_gap_recognition);
        A999_findoneshot_vbs(img1, idx, Nb, Ns, sensi, edget,outside_radi, outside_center, 0, Path_structure,1);
    end
end
end

function A3_saving(Nn,N,numFrams,frequency,accelerate,Frames_gap_recognition,par_size,Path_P0,Path_structure,par_type,outside_center)
Pa=zeros(Nn,3,numFrams);
if Nn
    for k = 1:numFrams
        filename = sprintf('%06d.structure',k);
        load([Path_structure,filesep,filename],'structure')
        Pa(:,:,k)= [structure.centers structure.theta];
    end

    % dPa = diff(Pa(:,1:2,:), 1, 3);
    % dist = sqrt(sum(dPa.^2, 2));
    % n = find(any(dist > 50, 3));
    % Pa(n,:,:) = [];
    % Pa(:,1:2,:) = Pa(:,1:2,:) - reshape(outside_center, 1, 2, 1);
    % Pa(:,2:3,:) = - Pa(:,2:3,:);

    save([Path_P0,filesep,'Pan',par_type,'_',num2str(Nn),'_',num2str(frequency),'_',num2str(accelerate),'_',num2str(Frames_gap_recognition),'.mat'],'Pa');
end
end

function A2_tracking(n_F_Track,Frames_gap_Track,numFrams,Path_structure,N)
% 验证每个分段追踪的第一帧的粒子数都是对的
if N
    for k=1:n_F_Track
        idxxx=(k-1)*Frames_gap_Track+1;
        %disp(idxxx)
        filename=sprintf('%06d.structure',idxxx);
        t2=load([Path_structure,filesep,filename],'structure');
        centers2=t2.structure.centers;
        if size(centers2,1)~=N
            for idxt=1:200
                idxxx=idxxx-1;
                filename=sprintf('%06d.structure',idxxx);
                t1=load([Path_structure,filesep,filename],'structure');
                centersp=t1.structure.centers;
                if size(centersp,1)==N
                    break
                end
            end
            if size(centersp,1)~=N
                disp(idxxx)
            end

            for idxw=1:((k-1)*Frames_gap_Track+1-idxxx)
                idxs=idxw+idxxx-1;
                partracking(idxs,Path_structure);
            end
        end
    end
    %
    parfor k=1:n_F_Track
        for idxi=1:Frames_gap_Track-1
            idxxx=(k-1)*Frames_gap_Track+idxi;
            partracking(idxxx,Path_structure);
        end
    end
    %

    %识别出分段之间的排序指标
    for idxj=1:n_F_Track-1
        filename=sprintf('%06d.structure',Frames_gap_Track*idxj);
        t1=load([Path_structure,filesep,filename],'structure');
        centers1=t1.structure.centers;

        filename=sprintf('%06d.structure',Frames_gap_Track*idxj+1);
        t2=load([Path_structure,filesep,filename],'structure');
        centers2=t2.structure.centers;

        costMatrix = pdist2(centers1, centers2);
        penaltyMatrix = costMatrix;
        % penaltyMatrix(costMatrix < 15) = penaltyMatrix(costMatrix < 15) - 1e5;
        % penaltyMatrix(costMatrix >= 15) = exp(-0.1 * (costMatrix(costMatrix >= 15) - 15));
        matches = matchpairs(penaltyMatrix, 1e10, 'min');

        p=zeros(size(centers1,1),1);
        for i=1:size(matches,1)
            p(matches(i,1))=matches(i,2);
        end

        P_track(:,idxj)=p;
        if length(unique(p))~=N
            stop;
        end
    end

    %对分段排序指标进行迭代
    P_track_re=zeros(size(P_track));
    P_track_re(:,1)=P_track(:,1);
    for i=2:size(P_track,2)
        P_track_re(:,i)=P_track(P_track_re(:,i-1),i);
    end

    %对分段进行排序
    parfor idxk=(Frames_gap_Track+1):numFrams

        filename=sprintf('%06d.structure',idxk);
        t1=load([Path_structure,filesep,filename],'structure');
        centers1=t1.structure.centers;
        theta1=t1.structure.theta;

        idxt=(floor((idxk-1)/Frames_gap_Track));
        p=P_track_re(:,idxt);
        centers_in_order=centers1(p,:);
        theta_in_order=theta1(p,:);

        NN = size(centers_in_order,1);
        structure = table;
        structure.id = (1:NN)';
        structure.centers=centers_in_order;
        structure.theta=theta_in_order;
        A999_parsave(Path_structure,idxk,structure)
    end
end
end

function []=partracking(idxxx,Path_structure)
filename=sprintf('%06d.structure',idxxx);
t1=load([Path_structure,filesep,filename],'structure');
centers1 = single(t1.structure.centers); % 转换为 single 类型
theta1=t1.structure.theta;

filename=sprintf('%06d.structure',idxxx+1);
t2=load([Path_structure,filesep,filename],'structure');
centers2 = single(t2.structure.centers); % 转换为 single 类型
centers2 = unique(centers2, 'rows', 'stable');
theta2=t2.structure.theta;




% 计算 centers1 和 centers2 之间的距离矩阵
costMatrix = pdist2(centers1, centers2);

% 创建惩罚矩阵，并对距离小于 15 的部分进行加权
penaltyMatrix = costMatrix;
% penaltyMatrix(costMatrix < 15) = penaltyMatrix(costMatrix < 15) - 1e5;
% penaltyMatrix(costMatrix > 30) = Inf;
% 使用 matchpairs 函数进行最小代价匹配
matches = matchpairs(penaltyMatrix, 1e10, 'min');

% 初始化匹配后的矩阵 centers_in_order 和 theta_in_order
centers_in_order = zeros(size(centers1));
theta_in_order = zeros(size(centers1, 1), size(theta2, 2));

% 根据匹配结果填充 centers_in_order 和 theta_in_order
for i = 1:size(matches, 1)
    centers_in_order(matches(i, 1), :) = centers2(matches(i, 2), :);
    theta_in_order(matches(i, 1), :) = theta2(matches(i, 2), :);
end

% 找到未匹配的 centers1 索引
all_indices = (1:size(centers1, 1))';
unmatched_indices = setdiff(all_indices, matches(:, 1));

% 获取未匹配的 centers1 的坐标
missing_centers = centers1(unmatched_indices, :);
missing_theta = theta1(unmatched_indices, :); % 获取未匹配的角度

% 对缺失的颗粒进行位置调整
adjusted_centers = zeros(size(missing_centers));
adjusted_theta = zeros(size(missing_theta)); % 初始化调整后的角度
for i = 1:size(missing_centers, 1)
    found_position = false;

    % 尝试在 [-15, 15] 的范围内进行位置调整
    for dx = -0.5:0.5:0.5
        for dy = -0.5:0.5:0.5
            new_position = missing_centers(i, :) + [dx, dy];
            distances = pdist2(new_position, centers2);
            % 如果新位置与所有已有点的距离均大于等于 15，则接受该位置
            if all(distances >= 15*2*0.8)
                adjusted_centers(i, :) = new_position;
                adjusted_theta(i, :) = missing_theta(i, :); % 赋值上一帧的角度
                found_position = true;
                break;
            end
        end
        if found_position
            break;
        end
    end

    % 如果未找到合适的位置，则保持原位置并赋值上一帧角度
    if ~found_position
        adjusted_centers(i, :) = missing_centers(i, :);
        adjusted_theta(i, :) = missing_theta(i, :); % 使用上一帧的角度
    end
end

% 将调整后的缺失颗粒及其角度加入 centers2 和 theta2
centers2 = [centers2; adjusted_centers];
theta2 = [theta2; adjusted_theta]; % 追加角度信息

% 重新计算完整的代价矩阵并进行排序
costMatrix = pdist2(centers1, centers2);
penaltyMatrix = costMatrix;
penaltyMatrix(costMatrix < 15) = penaltyMatrix(costMatrix < 15) - 1e5;
matches = matchpairs(penaltyMatrix, 1e10, 'min');

% 根据最终匹配结果填充 centers_in_order 和 theta_in_order
centers_in_order = centers2(matches(:, 2), :);
theta_in_order = theta2(matches(:, 2), :);


for i = 1:size(matches, 1)
    centers_in_order(matches(i, 1), :) = centers2(matches(i, 2), :);
    theta_in_order(matches(i, 1), :) = theta2(matches(i, 2), :);
end
NN = size(centers_in_order,1);
structure = table;
structure.id = (1:NN)';
structure.centers=centers_in_order;
structure.theta=theta_in_order;
A999_parsave(Path_structure,idxxx+1,structure)
end

function []=A999_parsave(Path_structure_re,k,structure)
save([Path_structure_re,filesep,sprintf('%06d',k),'.structure.mat'],'structure');
end

function A4_check(Path_P0,Ns,Nb,par_type,frequency,accelerate,Frames_gap_recognition)
hold on

if Ns ~= 0
    file_path = fullfile(Path_P0, ...
        ['Pan', par_type, '_', num2str(Ns+Nb), '_', num2str(Ns), '_small_', ...
        num2str(frequency), '_', num2str(accelerate), '_', ...
        num2str(Frames_gap_recognition), '.mat']);
    m = matfile(file_path);
    sz = size(m, 'Pa');
    Pa_last = m.Pa(:,:,sz(3));   % 只读取最后一帧

    centers_small = squeeze(Pa_last(:,1:2,:)); theta_small = squeeze(Pa_last(:,3,:));
    viscircles(centers_small,15*ones(size(centers_small,1),1),'edgecolor','c');
    scatter(centers_small(:,1),centers_small(:,2),200,'c.')
    for i = 1:size(centers_small,1)
        dx = 15 * cos(theta_small(i));
        dy = 15 * sin(theta_small(i));
        endX = centers_small(i,1) + dx;
        endY = centers_small(i,2) + dy;
        plot([centers_small(i,1), endX], [centers_small(i,2), endY], 'c-', 'LineWidth', 1.5);
    end
end

if Nb ~= 0
    file_path = fullfile(Path_P0, ...
        ['Pan', par_type, '_', num2str(Ns+Nb), '_', num2str(Nb), '_big_', ...
        num2str(frequency), '_', num2str(accelerate), '_', ...
        num2str(Frames_gap_recognition), '.mat']);
    m = matfile(file_path);
    sz = size(m, 'Pa');
    Pa_last = m.Pa(:,:,sz(3));   % 只读取最后一帧

    centers_big = squeeze(Pa_last(:,1:2,:)); theta_big = squeeze(Pa_last(:,3,:));
    viscircles(centers_big,21.8*ones(size(centers_big,1),1),'edgecolor','r');
    scatter(centers_big(:,1),centers_big(:,2),200,'r.')
    for i = 1:size(centers_big,1)
        dx = 15 * cos(theta_big(i));
        dy = 15 * sin(theta_big(i));
        endX = centers_big(i,1) + dx;
        endY = centers_big(i,2) + dy;
        plot([centers_big(i,1), endX], [centers_big(i,2), endY], 'r-', 'LineWidth', 1.5);
    end
end
title('last')
axis equal
xlim([-850 850])
ylim([-850 850])
end
```


